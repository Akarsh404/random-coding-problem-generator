import axios from 'axios';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: "Method Not Allowed" });
  
  const { tags, difficulty } = req.body;
  const query = `
    query questionList($categorySlug: String, $filters: QuestionListFilterInput) {
      questionList(categorySlug: $categorySlug, filters: $filters) {
        data { titleSlug }
      }
    }
  `;

  const variables = {
    categorySlug: "",
    filters: {
      tags: tags && tags.length > 0 ? tags : undefined,
      difficulty: difficulty || undefined
    }
  };

  try {
    const response = await axios.post('https://leetcode.com/graphql', { query, variables });
    const questions = response.data.data.questionList.data;
    if (!questions || questions.length === 0) return res.status(404).json({ error: "No questions found" });
    
    const randomIdx = Math.floor(Math.random() * questions.length);
    res.status(200).json(questions[randomIdx]);
  } catch (error) {
    res.status(500).json({ error: "API Error" });
  }
}