import { LocationMetrics, RiskHierarchy } from '../types';

const RAW_API_BASE = import.meta.env.VITE_API_BASE_URL?.trim();
const RAW_BACKEND_BASE = import.meta.env.VITE_BACKEND_BASE_URL?.trim();

const API_BASE_URL = RAW_API_BASE || '/api';
const BACKEND_BASE_URL = RAW_BACKEND_BASE || '';

const withBase = (base: string, path: string) => {
    const normalizedBase = base.replace(/\/$/, '');
    return `${normalizedBase}${path}`;
};

const getQueryEndpoint = () => (BACKEND_BASE_URL ? withBase(BACKEND_BASE_URL, '/query') : '/query');

export const api = {
    getStates: async (): Promise<string[]> => {
        const response = await fetch(withBase(API_BASE_URL, '/states'));
        if (!response.ok) throw new Error('Failed to fetch states');
        return response.json();
    },

    getDistricts: async (state: string): Promise<string[]> => {
        const response = await fetch(withBase(API_BASE_URL, `/districts?state=${encodeURIComponent(state)}`));
        if (!response.ok) throw new Error('Failed to fetch districts');
        return response.json();
    },

    getData: async (state: string, district: string): Promise<LocationMetrics> => {
        const response = await fetch(
            withBase(API_BASE_URL, `/data?state=${encodeURIComponent(state)}&district=${encodeURIComponent(district)}`)
        );
        if (!response.ok) throw new Error('Failed to fetch data');
        return response.json();
    },

    getRiskHierarchy: async (): Promise<RiskHierarchy> => {
        const response = await fetch(withBase(API_BASE_URL, '/risk-hierarchy'));
        if (!response.ok) throw new Error('Failed to fetch risk hierarchy');
        return response.json();
    },

    queryAI: async (context: string, query: string): Promise<{ answer: string }> => {
        const response = await fetch(getQueryEndpoint(), {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ context, query }),
        });
        if (!response.ok) throw new Error('AI service unavailable');
        return response.json();
    },

    getHistory: async (): Promise<{ query: string; answer: string; time: string }[]> => {
        const response = await fetch(withBase(API_BASE_URL, '/history'));
        if (!response.ok) return [];
        return response.json();
    },

    saveHistory: async (query: string, answer: string) => {
        await fetch(withBase(API_BASE_URL, '/history'), {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ query, answer }),
        });
    }
};
