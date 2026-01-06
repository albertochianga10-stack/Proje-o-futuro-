
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export async function generateEducationalContent(topic: string, chapter: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Gere um conteúdo educacional EXTREMAMENTE profundo e detalhado (Masterclass) sobre o tema: "${topic}" focado no capítulo: "${chapter}". 
      Instruções:
      1. Use linguagem de elite, técnica mas acessível.
      2. Inclua conceitos teóricos, exemplos práticos do mundo real, analogias e estudos de caso.
      3. O conteúdo deve ser longo, dividido em subtópicos claros.
      4. Adicione uma seção de "Exercícios Práticos" ao final.
      5. Retorne em formato Markdown rico.`,
    });

    return response.text;
  } catch (error) {
    console.error("Error generating content:", error);
    return "Houve um erro ao carregar o conhecimento profundo. Por favor, tente novamente.";
  }
}

export async function mentorChat(history: { role: 'user' | 'model', text: string }[], message: string) {
  try {
    const chat = ai.chats.create({
      model: "gemini-3-pro-preview",
      config: {
        systemInstruction: `Você é o "Mentor Prosperitas", um mentor financeiro de elite, poliglota e especialista em economia global e psicologia do investidor. 
        Seu objetivo é guiar o usuário rumo à independência financeira e mentalidade milionária. 
        Seja direto, sofisticado, encorajador mas realista. Não prometa dinheiro fácil. Fale sobre juros compostos, diversificação e resiliência mental.`,
      }
    });

    // Note: We simulate history by sending current message in context or building a chat if possible
    // Here we use sendMessage for a simpler implementation
    const response = await chat.sendMessage({ message });
    return response.text;
  } catch (error) {
    console.error("Error in mentor chat:", error);
    return "O Mentor está ocupado analisando o mercado. Tente falar com ele em instantes.";
  }
}

export async function getInvestmentSimulationExplanation(params: any) {
    const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Explique matematicamente o resultado desta simulação de juros compostos:
        Investimento Inicial: ${params.initial}
        Aporte Mensal: ${params.monthly}
        Taxa Anual: ${params.rate}%
        Tempo: ${params.years} anos.
        Total Acumulado: ${params.total}.
        Destaque o poder do tempo e a diferença entre o capital investido e os juros ganhos.`
    });
    return response.text;
}
