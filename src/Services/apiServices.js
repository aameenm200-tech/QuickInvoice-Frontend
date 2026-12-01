import API from "./api";

export const saveInvoice = (invoiceDetails) => {
    return API.post("/invoice", invoiceDetails);
};

export const getInvoices = () => {
    return API.get("/invoice");
};

export const getInvoiceById = (id) => {
    return API.get(`/invoice/${id}`);
};

export const updateInvoice = (id, invoiceDetails) => {
    return API.put(`/invoice/${id}`, invoiceDetails);
};

export const deleteInvoice = (id) => {
    return API.delete(`/invoice/${id}`);
};
export const saveDownload = (downloadDetails) => {
    return API.post("/downloads", downloadDetails);
};

export const getDownloads = () => {
    return API.get("/downloads");
};

export const deleteDownload = (id) => {
    return API.delete(`/downloads/${id}`);
};