
import { GoogleGenAI } from "@google/genai";
import { Employee, PayrollRecord } from "../types";

export const getAIInsights = async (employees: Employee[], payroll: PayrollRecord[]) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    As an expert HR Analyst, analyze the following employee and payroll data for a company in Pakistan (PKR currency).
    
    Employees: ${JSON.stringify(employees.map(e => ({ name: e.name, dept: e.department, salary: e.baseSalary })))}
    Payroll: ${JSON.stringify(payroll.map(p => ({ month: p.month, net: p.netSalary, ot: p.overtimeHours })))}
    
    Please provide:
    1. A summary of the total monthly expenditure.
    2. Identify potential high-spending departments.
    3. Analyze overtime trends.
    4. Suggest optimizations for better budget management.
    
    Keep the tone professional and concise.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        thinkingConfig: { thinkingBudget: 0 }
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Unable to generate AI insights at this moment. Please check your internet connection.";
  }
};
