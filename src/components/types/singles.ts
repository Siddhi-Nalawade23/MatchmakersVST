export interface singles{
    age: number;
    brokerNumber: string;
    createdAt: string;
    firstName: string;
    formData: {
        Age: string;
        Gender: string;
    };
    gender: string;
    id: number;
    isBusy: boolean;
    lastName: string;
    location: string;
    nickname: string;
    onBehalfOf: string;
    phone: string;
    profileImageUrl: string;
    profileImageUrls: string[];
    profileImages: string[];
    resumeFileUrl: string;
    resume_doc: string;
    role: string;
    sId1: string;
    specialCode: string;
    status: string;
    submittedAt: string;
    updatedAt: string;
    userId: number;
}

export interface AddSingleData {
    firstName: string;
    lastName: string;
    phone: string;
    gender: string;
    age: string;
    nickname: string;
    formData: {
        Age: string;
        Gender: string;
    };
}

