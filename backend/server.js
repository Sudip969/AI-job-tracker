require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');
const { GoogleGenAI } = require('@google/genai');

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

// Set up AI
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const AI_MODEL = 'gemini-2.5-flash';

// --------
// REST API for Jobs
// --------

// Get all jobs
app.get('/jobs', async (req, res) => {
  try {
    const jobs = await prisma.job.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json(jobs);
  } catch (error) {
    console.error('Error fetching jobs:', error);
    res.status(500).json({ error: 'Failed to fetch jobs' });
  }
});

// Create a new job
app.post('/jobs', async (req, res) => {
  const { company, role, status, notes, dateApplied } = req.body;
  try {
    const newJob = await prisma.job.create({
      data: {
        company,
        role,
        status: status || 'Applied',
        notes,
        dateApplied: dateApplied || new Date().toISOString().split('T')[0]
      }
    });
    res.status(201).json(newJob);
  } catch (error) {
    console.error('Error creating job:', error);
    res.status(500).json({ error: 'Failed to create job' });
  }
});

// Update a job (useful for drag-and-drop Kanban)
app.put('/jobs/:id', async (req, res) => {
  const { id } = req.params;
  const { company, role, status, notes, dateApplied } = req.body;

  try {
    const updatedJob = await prisma.job.update({
      where: { id },
      data: {
        company,
        role,
        status,
        notes,
        dateApplied
      }
    });
    res.json(updatedJob);
  } catch (error) {
    console.error('Error updating job:', error);
    res.status(500).json({ error: 'Failed to update job' });
  }
});

// Delete a job
app.delete('/jobs/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.job.delete({
      where: { id }
    });
    res.json({ message: 'Job deleted successfully' });
  } catch (error) {
    console.error('Error deleting job:', error);
    res.status(500).json({ error: 'Failed to delete job' });
  }
});

// --------
// AI Analysis Endpoint
// --------
app.post('/analyze', async (req, res) => {
  const { resumeText, jobDescription } = req.body;

  if (!resumeText || !jobDescription) {
    return res.status(400).json({ error: 'Missing resume or job description' });
  }

  const prompt = `
  You are an expert technical recruiter and resume reviewer. I will provide you with a Job Description and a Resume.
  Your goal is to compare the given Resume with the Job Description and provide actionable feedback.

  Job Description:
  """
  ${jobDescription}
  """

  Resume:
  """
  ${resumeText}
  """

  Provide the following:
  1. A list of exact missing keywords from the job description that strongly influence ATS parsing.
  2. Actionable suggestions for what to rewrite/add in the resume to significantly improve the chances of getting an interview.
  3. A brief summary of how well the resume matches the job description.

  Please output the response in a structured format (Markdown is fine). Wait, actually, let's keep it strictly plain text or nicely formatted Markdown so the Frontend can render it effortlessly. Don't wrap it in a JSON structure, just pure markdown string.
  `;

  try {
    if (!process.env.GEMINI_API_KEY) {
       return res.status(500).json({ error: 'Server AI Key is not configured' });
    }

    const response = await ai.models.generateContent({
        model: AI_MODEL,
        contents: prompt
    });

    res.json({ analysis: response.text });
  } catch (error) {
    console.error('Error analyzing resume:', error);
    res.status(500).json({ error: 'Failed to analyze resume with AI' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
