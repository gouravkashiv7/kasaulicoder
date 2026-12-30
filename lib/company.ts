export interface Company {
  legalName: string | null;
  address: string | null;
  email: string | null;
  phone: string | null;
  /** Completes "These terms are governed by ...", e.g. "the laws of India". */
  governingLaw: string | null;
  /** Shown as written, label included, e.g. "GSTIN 00XXXXX0000X0X0". */
  registration: string | null;
}

// Facts supplied by Gourav only. A field left null is not shown anywhere.
export const company: Company = {
  legalName: null,
  address: null,
  email: null,
  phone: null,
  governingLaw: null,
  registration: null,
};

/** The known facts under their schema.org Organization names. */
export function organizationFacts(c: Company): Record<string, string> {
  const facts = {
    legalName: c.legalName,
    address: c.address,
    email: c.email,
    telephone: c.phone,
  };
  return Object.fromEntries(
    Object.entries(facts).filter((entry): entry is [string, string] =>
      Boolean(entry[1]),
    ),
  );
}
