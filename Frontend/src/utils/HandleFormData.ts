type ExtractedData = { 
  [key: string]: FormDataEntryValue | null 
};

export class HandleFormData {

  static extractFormData(formData: FormData, fields: string[]): ExtractedData {
    const extractedData: ExtractedData = {};

    fields.forEach(field => {
      extractedData[field] = formData.get(field);
      this.validateType(extractedData[field], 'string');
    });

    return extractedData;
  }

  static validateType(value: FormDataEntryValue | null, type: string): void {
    if(typeof value !== type) throw new Error('Incorrect type derived from FormDataValues.');
  }
}