const { GoogleGenAI } = require("@google/genai")
const { z } = require("zod")
const puppeteer = require("puppeteer")

const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_GENAI_API_KEY })

const interviewReportSchema = z.object({
    matchScore: z.number(),
    technicalQuestions: z.array(z.object({
        question: z.string(),
        intention: z.string(),
        answer: z.string()
    })),
    behavioralQuestions: z.array(z.object({
        question: z.string(),
        intention: z.string(),
        answer: z.string()
    })),
    skillGaps: z.array(z.object({
        skill: z.string(),
        severity: z.enum(["low", "medium", "high"])
    })),
    preparationPlan: z.array(z.object({
        day: z.number(),
        focus: z.string(),
        tasks: z.array(z.string())
    })),
    title: z.string()
})

// ✅ Real, valid Gemini model names
const GEMINI_MODELS = [
    "gemini-2.0-flash",
    "gemini-1.5-flash",
    "gemini-1.5-flash-8b"
]

async function generateWithFallback(request) {
    let lastErr
    for (let i = 0; i < GEMINI_MODELS.length; i++) {
        const model = GEMINI_MODELS[i]
        try {
            return await ai.models.generateContent({ ...request, model })
        } catch (err) {
            lastErr = err
            const status = err.status ?? err.response?.status
            const isLast = i === GEMINI_MODELS.length - 1
            if (status !== 503 && status !== 429) throw err
            if (isLast) break
            console.log(`${model} busy (${status}), trying next...`)
        }
    }
    throw lastErr
}

function safeParse(text) {
    if (typeof text !== "string") {
        throw new Error("AI response text is missing")
    }
    try {
        return JSON.parse(text)
    } catch {
        // non-greedy extraction of first JSON object
        const start = text.indexOf("{")
        if (start === -1) throw new Error("AI response is not valid JSON")
        // balance braces to find matching end
        let depth = 0, end = -1
        for (let i = start; i < text.length; i++) {
            if (text[i] === "{") depth++
            else if (text[i] === "}") {
                depth--
                if (depth === 0) { end = i; break }
            }
        }
        if (end === -1) throw new Error("AI response is not valid JSON")
        return JSON.parse(text.slice(start, end + 1))
    }
}

async function generateInterviewReport({ resume, selfDescription, jobDescription }) {
    const prompt = `Generate an interview report for a candidate with the following details:
Resume: ${resume}
Self Description: ${selfDescription}
Job Description: ${jobDescription}`
    const response = await generateWithFallback({
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseJsonSchema: z.toJSONSchema(interviewReportSchema)
        }
    })
    return safeParse(response.text)
}

async function generatePdfFromHtml(htmlContent) {
    const browser = await puppeteer.launch({
        headless: "new",
        args: [
            "--no-sandbox",
            "--disable-setuid-sandbox",
            "--disable-dev-shm-usage",
            "--single-process"
        ]
    })
    try {
        const page = await browser.newPage()
        await page.setContent(htmlContent, { waitUntil: "networkidle0" })
        return await page.pdf({
            format: "A4",
            printBackground: true,
            margin: { top: "20mm", bottom: "20mm", left: "15mm", right: "15mm" }
        })
    } finally {
        await browser.close()
    }
}

async function generateResumePdf({ resume, selfDescription, jobDescription }) {
    const resumePdfSchema = z.object({ html: z.string() })

    const prompt = `Generate a resume for a candidate with the following details:
Resume: ${resume}
Self Description: ${selfDescription}
Job Description: ${jobDescription}

The response should be a JSON object with a single field "html" containing the HTML of the resume.
Tailor the resume to the job description and highlight the candidate's strengths and relevant experience.
Use only facts given above. Do not invent skills, experience or numbers.
It should read like a human-written resume, with a simple and professional design.
It should be ATS friendly and ideally 1-2 pages long.`

    const response = await generateWithFallback({
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseJsonSchema: z.toJSONSchema(resumePdfSchema)
        }
    })

    const jsonContent = safeParse(response.text)
    return await generatePdfFromHtml(jsonContent.html)
}

module.exports = { generateInterviewReport, generateResumePdf }