import {
    getAllInterviewReports,
    generateInterviewReport,
    getInterviewReportById,
    generateResumePdf
} from "../services/interview.api"
import { useContext } from "react"
import { InterviewContext } from "../interview.context"

export const useInterview = () => {
    const context = useContext(InterviewContext)
    if (!context) throw new Error("useInterview must be used within an InterviewProvider")

    const { loading, setLoading, report, setReport, reports, setReports } = context

    const generateReport = async ({ jobDescription, selfDescription, resumeFile }) => {
        setLoading(true)
        try {
            const response = await generateInterviewReport({ jobDescription, selfDescription, resumeFile })
            if (response?.interviewReport) {
                setReport(response.interviewReport)
                return { success: true, report: response.interviewReport }
            }
            return { success: false, message: "No report returned" }
        } catch (error) {
            const message = error.response?.data?.message || error.message
            console.error("generateReport:", message)
            return { success: false, message }
        } finally {
            setLoading(false)
        }
    }

    const getReportById = async (interviewId) => {
        setLoading(true)
        try {
            const response = await getInterviewReportById(interviewId)
            if (response?.interviewReport) {
                setReport(response.interviewReport)
                return { success: true, report: response.interviewReport }
            }
            return { success: false, message: "Report not found" }
        } catch (error) {
            const message = error.response?.data?.message || error.message
            console.error("getReportById:", message)
            return { success: false, message }
        } finally {
            setLoading(false)
        }
    }

    const getReports = async () => {
        setLoading(true)
        try {
            const response = await getAllInterviewReports()
            if (response?.interviewReports) {
                setReports(response.interviewReports)
                return { success: true, reports: response.interviewReports }
            }
            return { success: true, reports: [] }
        } catch (error) {
            const message = error.response?.data?.message || error.message
            console.error("getReports:", message)
            return { success: false, message, reports: [] }
        } finally {
            setLoading(false)
        }
    }

    const getResumePdf = async (interviewReportId) => {
        setLoading(true)
        try {
            const blob = await generateResumePdf({ interviewReportId })
            const url = window.URL.createObjectURL(blob)
            const link = document.createElement("a")
            link.href = url
            link.setAttribute("download", `resume_${interviewReportId}.pdf`)
            document.body.appendChild(link)
            link.click()
            link.remove()
            // ✅ Delay revoke so the browser can start the download
            setTimeout(() => window.URL.revokeObjectURL(url), 1000)
            return { success: true }
        } catch (error) {
            const message = error.response?.data?.message || error.message
            console.error("getResumePdf:", message)
            return { success: false, message }
        } finally {
            setLoading(false)
        }
    }

    return { loading, report, reports, generateReport, getReportById, getReports, getResumePdf }
}