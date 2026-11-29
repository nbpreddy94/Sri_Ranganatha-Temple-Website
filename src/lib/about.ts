export interface BoardMember {
  name: string;
  title: string;
  email: string;
}

export interface CoordinatingMember {
  name: string;
  title: string;
}

export interface TempleDocument {
  slug: string;
  title: string;
  year: string;
  kind: "financial" | "bylaws" | "application";
}

export const boardMembers: BoardMember[] = [
  { name: "Sadasivudu Etta", title: "Chairman", email: "bot@ranganatha.org" },
  { name: "Naga Vikas Sirigudi", title: "Treasurer", email: "bot@ranganatha.org" },
  { name: "Chakradhar Papareddy", title: "Secretary", email: "bot@ranganatha.org" },
  { name: "Senthil Kumar Vellaiappan", title: "Board Member", email: "bot@ranganatha.org" },
  { name: "Vandana Dharmapuri", title: "Board Member", email: "bot@ranganatha.org" },
  { name: "Sreenivasulu Megati", title: "Board Member", email: "bot@ranganatha.org" },
  { name: "Namrata Radhakrishnan", title: "Board Member", email: "bot@ranganatha.org" },
  { name: "Muthu Sundaresan", title: "Board Member", email: "bot@ranganatha.org" },
  { name: "Kumaravel Shaktivel", title: "Board Member", email: "bot@ranganatha.org" },
];

export const coordinatingMembers: CoordinatingMember[] = [
  { name: "Sri Krishna Desika Jeeyar Swamy", title: "Religious Committee Chairman" },
  { name: "Sam Raju", title: "Construction Services" },
  { name: "Shankar Ratnaswamy", title: "Construction Services" },
  { name: "Mythili Krishnan", title: "Cultural Services" },
  { name: "Ravi Radhakrishnan", title: "Volunteer Services" },
  { name: "Indra Pal, Esq.", title: "Legal Services" },
];

export const importantDocuments: TempleDocument[] = [
  { slug: "audited-financial-statements-2024.pdf", title: "Audited Financial Statements - 2024", year: "2024", kind: "financial" },
  { slug: "audited-financial-statements-2023.pdf", title: "Audited Financial Statements - 2023", year: "2023", kind: "financial" },
  { slug: "audited-financial-statements-2022.pdf", title: "Audited Financial Statements - 2022", year: "2022", kind: "financial" },
  { slug: "audited-financial-statements-2021.pdf", title: "Audited Financial Statements - 2021", year: "2021", kind: "financial" },
  { slug: "audited-financial-statements-2020.pdf", title: "Audited Financial Statements - 2020", year: "2020", kind: "financial" },
  { slug: "audited-financial-statements-2019.pdf", title: "Audited Financial Statements - 2019", year: "2019", kind: "financial" },
  { slug: "audited-financial-statements-2018.pdf", title: "Audited Financial Statements - 2018", year: "2018", kind: "financial" },
  { slug: "srt-by-laws-2018.pdf", title: "SRT-BY-LAWS - 2018", year: "2018", kind: "bylaws" },
  { slug: "audited-financial-statements-2017.pdf", title: "Audited Financial Statements - 2017", year: "2017", kind: "financial" },
  { slug: "audited-financial-statements-2016.pdf", title: "Audited Financial Statements - 2016", year: "2016", kind: "financial" },
  { slug: "audited-financial-statements-2015.pdf", title: "Audited Financial Statements - 2015", year: "2015", kind: "financial" },
  { slug: "audited-financial-statements-2014.pdf", title: "Audited Financial Statements - 2014", year: "2014", kind: "financial" },
  { slug: "audited-financial-statements-2013.pdf", title: "Audited Financial Statements - 2013", year: "2013", kind: "financial" },
  { slug: "audited-financial-statements-2012.pdf", title: "Audited Financial Statements - 2012", year: "2012", kind: "financial" },
];

export const priestApplicationDoc: TempleDocument = {
  slug: "priest-application-form.pdf",
  title: "Priest Application Form",
  year: "",
  kind: "application",
};
