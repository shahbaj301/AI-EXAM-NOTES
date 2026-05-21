import { serverUrl } from "../config.js";
import axios from "axios";
import { setUserData } from "../redux/userSlice";

export const getCurrentUser = async (dispatch) => {
  try {
    const result = await axios.get(serverUrl + "/api/user/currentuser", {
      withCredentials: true,
    });
    console.log(result.data);
    dispatch(setUserData(result.data));
    return result.data;
  } catch (error) {
    const status = error?.response?.status;

    if (status === 401) {
      dispatch(setUserData(null));
      return null;
    }

    console.log(error);
    return null;
  }
};

export const generateNotes = async (payload) => {
  try {
    const result = await axios.post(
      serverUrl + "/api/notes/generate-notes",
      payload,
      { withCredentials: true }
    );
    console.log(result.data);
    return result.data;
  } catch (error) {
    console.log(error);
    return null;
  }
};

export const downloadPdf = async (result) => {
  try {
    const response = await axios.post(
      serverUrl + "/api/pdf/generate-pdf",
      { result },
      {
        responseType: "blob",
        withCredentials: true,
      }
    );

    const blob = new Blob([response.data], {
      type: "application/pdf",
    });

    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "ExamNotesAI.pdf";
    link.click();

    window.URL.revokeObjectURL(url);
  } catch {
    throw new Error("PDF download failed");
  }
};

export const generateQuiz = async (notes) => {
  try {
    const result = await axios.post(
      serverUrl + "/api/quiz/generate-quiz",
      { notes },
      { withCredentials: true }
    );
    return result.data;
  } catch (error) {
    console.log(error);
    throw new Error(
      error?.response?.data?.message ||
        error?.message ||
        "Failed to generate quiz"
    );
  }
};

export const saveQuizAttempt = async (payload) => {
  try {
    const result = await axios.post(
      serverUrl + "/api/quiz/save-attempt",
      payload,
      { withCredentials: true }
    );
    console.log(result.data);
    return result.data;
  } catch (error) {
    console.log(error);
    return null;
  }
};

export const getDashboardStats = async () => {
  try {
    const result = await axios.get(
      serverUrl + "/api/dashboard/stats",
      { withCredentials: true }
    );
    console.log(result.data);
    return result.data;
  } catch (error) {
    console.log(error);
    return null;
  }
};
