/**
 * API服务模块
 * 封装所有后端接口调用
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

/**
 * 通用HTTP请求方法
 */
async function request<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<{ success: boolean; data?: T; error?: string }> {
    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            ...options,
            headers: {
                'Content-Type': 'application/json',
                ...options.headers,
            },
        });

        const result = await response.json();
        return result;
    } catch (error) {
        return {
            success: false,
            error: error instanceof Error ? error.message : '网络请求失败',
        };
    }
}

/**
 * 企业相关API
 */
export const enterpriseAPI = {
    /**
     * 获取企业列表
     */
    getList: async () => {
        return request('/enterprises');
    },

    /**
     * 获取企业详情
     */
    getDetail: async (id: string) => {
        return request(`/enterprises/${id}`);
    },
};

/**
 * 新闻相关API
 */
export const newsAPI = {
    /**
     * 获取新闻列表
     */
    getList: async (params?: { category?: string; limit?: number }) => {
        const query = new URLSearchParams();
        if (params?.category) query.append('category', params.category);
        if (params?.limit) query.append('limit', params.limit.toString());

        const queryString = query.toString();
        return request(`/news${queryString ? `?${queryString}` : ''}`);
    },

    /**
     * 获取新闻详情
     */
    getDetail: async (id: string) => {
        return request(`/news/${id}`);
    },
};

/**
 * 预约相关API
 */
export const appointmentAPI = {
    /**
     * 创建预约
     */
    create: async (data: {
        name: string;
        phone: string;
        company?: string;
        date: string;
        time_slot: string;
        purpose: string;
        note?: string;
    }) => {
        return request('/appointments', {
            method: 'POST',
            body: JSON.stringify(data),
        });
    },

    /**
     * 查询预约状态
     */
    getStatus: async (id: string) => {
        return request(`/appointments/${id}`);
    },
};

/**
 * 入驻申请相关API
 */
export const applicationAPI = {
    /**
     * 提交入驻申请
     */
    create: async (data: {
        company_name: string;
        website?: string;
        category: string;
        contact_name: string;
        contact_phone: string;
        contact_email: string;
        exhibit_type: string;
        description?: string;
    }) => {
        return request('/applications', {
            method: 'POST',
            body: JSON.stringify(data),
        });
    },

    /**
     * 查询申请状态
     */
    getStatus: async (id: string) => {
        return request(`/applications/${id}`);
    },
};

/**
 * 图片相关API
 */
export const imageAPI = {
    /**
     * 上传图片
     */
    upload: async (file: File, category: string = 'general', relatedId?: string) => {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('category', category);
        if (relatedId) {
            formData.append('related_id', relatedId);
        }

        try {
            const response = await fetch(`${API_BASE_URL}/images/upload`, {
                method: 'POST',
                body: formData,
            });

            return await response.json();
        } catch (error) {
            return {
                success: false,
                error: error instanceof Error ? error.message : '上传失败',
            };
        }
    },

    /**
     * 获取图片列表
     */
    getList: async (params?: { category?: string; limit?: number }) => {
        const query = new URLSearchParams();
        if (params?.category) query.append('category', params.category);
        if (params?.limit) query.append('limit', params.limit.toString());

        const queryString = query.toString();
        return request(`/images${queryString ? `?${queryString}` : ''}`);
    },

    /**
     * 获取图片详情
     */
    getDetail: async (id: string) => {
        return request(`/images/${id}`);
    },

    /**
     * 删除图片
     */
    delete: async (id: string) => {
        return request(`/images/${id}`, {
            method: 'DELETE',
        });
    },
};
