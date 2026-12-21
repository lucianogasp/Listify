import type { BodyObject } from '@/components/LoginForm/LoginForm';

export class HandleFormData {

  static extractFormData(formData: FormData): BodyObject {
    const email = formData.get('email');
    const password = formData.get('password');

    this.validateType(email, 'string');
    this.validateType(password, 'string');

    return {
      email: email as string,
      password: password as string
    };
  }

  static validateType(value: FormDataEntryValue | null, type: string): void {
    if(typeof value !== type) throw new Error('Incorrect type derived from FormDataValues...');
  }
}