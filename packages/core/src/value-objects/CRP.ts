export class CRP {
  private readonly value: string;

  constructor(value: string) {
    const cleaned = value.trim();
    const crpRegex = /^\d{2}\/\d{5,6}$/;
    if (!crpRegex.test(cleaned)) {
      throw new Error(`Registro CRP inválido: ${value}. O formato esperado é XX/XXXXX`);
    }
    this.value = cleaned;
  }

  getValue(): string {
    return this.value;
  }
}

