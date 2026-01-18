const axios = require("axios");


//get languagebyId
const getLanguageById = (lang) => {
  const language = {
    cpp: 54,
    java: 62,
    javascript: 63,
  };

  return language[lang.toLowerCase()];
};

//submit batch
const submitBatch = async (submission) => {

  const options = {
    method: "POST",
    url: "https://judge0-ce.p.rapidapi.com/submissions/batch",
    params: {
      base64_encoded: "false",
    },
    headers: {
      "x-rapidapi-key": "3ceb763fa5msh7768c2ea4e3c82dp16796djsn9ecac4631796",
      "x-rapidapi-host": "judge0-ce.p.rapidapi.com",
      "Content-Type": "application/json",
    },
    data: {
      submissions: submission,
    },
  };

  async function fetchData() {
    try {
      const response = await axios.request(options);
      return response.data;
    } catch (error) {
      console.error(error);
    }
  }

  return await fetchData();
};

const waiting = async (timer) => {
  setTimeout(() => {
    return 1;
  }, timer);
};

//submit Token and get result
const submitToken = async (resultToken) => {
  const options = {
    method: "GET",
    url: "https://judge0-ce.p.rapidapi.com/submissions/batch",
    params: {
      tokens: resultToken.join(","),
      base64_encoded: "false",
      fields: "*",
    },
    headers: {
      "x-rapidapi-key": "3ceb763fa5msh7768c2ea4e3c82dp16796djsn9ecac4631796",
      "x-rapidapi-host": "judge0-ce.p.rapidapi.com",
    },
  };

  async function fetchData() {
    try {
      const response = await axios.request(options);
      return response.data;
    } catch (error) {
       console.error("submitToken error:", error.response?.data || error);
      throw new Error("Token fetch failed");
    }
  }

  while (true) {
    const result = await fetchData();

    if (!result || !result.submissions) {
      throw new Error("Invalid response from Judge0");
    }
    const isResultObtained = result.submissions.every(
      (res) => res.status_id > 2
    );

    if (isResultObtained) {
      return result.submissions;
    }

    await waiting(1000);
  }
};
module.exports = { getLanguageById, submitBatch, submitToken };
