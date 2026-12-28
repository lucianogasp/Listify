type ExtractedData = { 
  [key: string]: FormDataEntryValue | null 
};

export class HandleFormData {

  static extractFormData(formData: FormData, fields: string[]): ExtractedData {
    const extractedData: ExtractedData = {};

    fields.forEach(field => {
      extractedData[field] = formData.get(field);
    });

    return extractedData;
  }

  static validateType(value: FormDataEntryValue | null, type: string): unknown {
    if(typeof value !== type) throw new Error('Incorrect type derived from FormDataValues.');

    return value;
  }
}