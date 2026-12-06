// Book covers, ghostwriting samples and audiobooks. All files live in the Drive portfolio.

export const driveThumb = (id: string, w = 700) =>
  `https://drive.google.com/thumbnail?id=${id}&sz=w${w}`;
export const driveFile = (id: string) => `https://drive.google.com/file/d/${id}/view`;
export const driveFolder = (id: string) => `https://drive.google.com/drive/folders/${id}`;

export type Cover = {
  title: string;
  kind: string;
  /** First id is the main cover. More ids are alternate versions or the back cover. */
  ids: string[];
  labels?: string[];
};

export const COVERS: Cover[] = [
  { title: "Synthetic Heart", kind: "Sci-fi romance", ids: ["1KJ2WykmAN5vvtFMHdN82a_a2cagPKK1H", "1PDc6avUTil-olt_Z6UADK70zXwgBtSac"], labels: ["Cover A", "Cover B"] },
  { title: "Blood Oath", kind: "Mafia thriller", ids: ["1U6QndM1lQ8aRFmyMivUGDN2FehmZCjPo"] },
  { title: "The Last Hunt", kind: "Dark romance", ids: ["1I8b7tQmHw_tCx70h0lL2ohV2JCsp4UED"] },
  { title: "Before the Winter", kind: "Book cover", ids: ["1tbAYmKOR2U3vqubie3itCITurTfu0nWq"] },
  { title: "Stories of Lost Souls", kind: "Horror", ids: ["1cXHcAE5y9GVgJzDioGohqNeIMfjWcqtU", "1JOP_1TGSQZzOS_Ja3LGbyimSRSThf0W3", "1bSQ4kGiWrL5JN2so0Je41z8zG02w4Ntx"], labels: ["Version 1", "Version 2", "Version 3"] },
  { title: "The Children of the Abandoned Mansion", kind: "Horror", ids: ["1s4KPQgziMfg0mY-BKztNtavrRruETKPQ", "1ivYjPMyd_EHmgxatLMK3A4j5zZ_n9Q47"], labels: ["Front cover", "Back cover"] },
  { title: "The Saber of Delgon", kind: "Fantasy", ids: ["1kEbIWPf6ACjTIxoXpFJ1wy8NB6zpSRiR"] },
  { title: "The Queen and Her Lone Knight", kind: "Fantasy", ids: ["1SGolZ0Or5qoJHPr7ixVwudPVbxvekJWH"] },
  { title: "The Hole", kind: "Sci-fi", ids: ["17PDGvupHD2wTIQewYEpfbvk2uHSxwrrF"] },
  { title: "Taming Her Wild Side", kind: "Book cover", ids: ["1Oy4WaQhyrnn4EkTIeb7ZaA6v21sckcxS"] },
  { title: "Officer Piggie", kind: "Children's book", ids: ["1OiMKYo8nZF9nzuuR_y8gDIzRGya8Af5g"] },
  { title: "My Lovely Dog Chu", kind: "Children's book", ids: ["1MOrgMhbPaMNIAXdV3MbkVQR0whV0SJcV"] },
  { title: "The Barn", kind: "Children's book", ids: ["1anHpOZhita7cc0wmNWathowJ1wB30PzH"] },
  { title: "Aayan's Big Day", kind: "Children's book", ids: ["1sW5E6BsOCkCteFALG4bLmRi7E1FgGdm4"] },
];

/** Covers shown in the small strip on the About section */
export const COVER_STRIP = ["Synthetic Heart", "Blood Oath", "The Saber of Delgon", "The Hole", "Officer Piggie"];

export const COVERS_FOLDER = driveFolder("1e5ZIOdqNLkyZvoUx7xHBsUQwb7PnFtVB");

export type Sample = {
  title: string;
  kind: string;
  note: string;
  id: string;
};

export const SAMPLE_GROUPS: { heading: string; items: Sample[] }[] = [
  {
    heading: "Novel chapters",
    items: [
      { title: "The Saber of Delgon", kind: "Sample chapters", note: "Fantasy. Chapters from the ghostwriting portfolio.", id: "1BYEqJ6yUyqg5ONvE2v-b1YPuOnKoIs_M" },
      { title: "The Children of the Abandoned Mansion", kind: "Sample chapters", note: "Horror. Chapters from the ghostwriting portfolio.", id: "1zMjadPq__Uk0lIzUSyFGRH16EDLtEQdd" },
      { title: "Chapter 3: The Oath Keeper", kind: "Chapter sample", note: "Fantasy, with a queen and her knight.", id: "1SGfgZI4aoMTlyB-IBJKuEgCARcsWvnj6" },
      { title: "Chapter 15: The Siege of Ashencross", kind: "Chapter sample", note: "Fantasy.", id: "1WsH_UgxruYCqt8-wZk_2czfDkqtqgncH" },
      { title: "Chapter 27: The Betrayer's Crown", kind: "Chapter sample", note: "Fantasy.", id: "1WuUcmP0MD3hX2ggtDcjeSTw2ohnO9Kzl" },
      { title: "Synthetic Heart", kind: "Novella", note: "Romance, sci-fi, action and emotional drama.", id: "16LB17-kltnwbJsZ2OFgzT87nREqhqcOC" },
    ],
  },
  {
    heading: "Short fiction",
    items: [
      { title: "The Drop", kind: "Short horror, 6 pages", note: "A man, a dark room, a dripping sound.", id: "1Aa7bVsfSv1nHNMMuQHCOeNlla59KFinY" },
      { title: "You Took Too Long", kind: "Short horror, 8 pages", note: "A boy alone in a house at night.", id: "1QmWnSfUCDu-y45_8ALjGUIrHxoROfbiK" },
      { title: "Enemies to Lovers Scene", kind: "Romance scene sample", note: "Two people sheltering from the rain.", id: "1fpLKCZLTMX4_hAmltdhpqOS3-vh5d1yU" },
    ],
  },
  {
    heading: "Outlines and summaries",
    items: [
      { title: "The Last Echo", kind: "Story outline", note: "18 chapters in five acts. Psychological sci-fi horror.", id: "1oPa_rR4tyP5c1MQjsrp1toXWzZYIIEWH" },
      { title: "Blood Oath", kind: "Story canvas", note: "Premise, characters and setting for a mafia thriller.", id: "1hQPK-1cCRAQhOM0W-mkxzSPSyia8b0GR" },
      { title: "The Ark of Noah", kind: "Summary report", note: "A two-page summary report.", id: "1n1_CfT04m27V3jYGYv5DQjTOBmMJdD3t" },
    ],
  },
];

export const WRITING_FOLDER = driveFolder("1oCWLhq3oyAqaETOHUQstIx-yuUNHnsAH");

export type Audiobook = {
  title: string;
  note: string;
  /** Single file audiobook or sample */
  id?: string;
  chapters?: { label: string; id: string }[];
  folder?: string;
};

export const AUDIOBOOKS: Audiobook[] = [
  {
    title: "The 5-to-9 Millionaire",
    note: "Full audiobook, about 5 hours 19 minutes.",
    id: "1UbFgwPVw9FWX2wn7bnyqTyCgbkvyo6xX",
  },
  {
    title: "Cloud Is Not the Strategy",
    note: "Chapters 1 to 5.",
    folder: driveFolder("18rIxjEV1iqmJImUtmKy6U1ibXu7vsTaF"),
    chapters: [
      { label: "Chapter 1", id: "1aVvgD-KUsq60ZJ6RNi0J7uPt1IJbSe79" },
      { label: "Chapter 2", id: "17C4nUR6KsumHbAMyoDTNMYnfFLNh5AWL" },
      { label: "Chapter 3", id: "1eq_91mPwmRZPmng9-UACmQFEkzRWMUQs" },
      { label: "Chapter 4", id: "1kjyrmwEH28a2vM2YMT2tMyic57_lXTO1" },
      { label: "Chapter 5", id: "1sifdH9D2cB3-fOHv6g3HQyyfKsyDJTFm" },
    ],
  },
  {
    title: "CONQUEST",
    note: "Chapters 1 to 5.",
    folder: driveFolder("11uq_JBZqAWRoMWDicUbr4PYrfulV2Pbc"),
    chapters: [
      { label: "Chapter 1", id: "1s-bntTcyzIS9VeEtACec17ekmGVlTPQO" },
      { label: "Chapter 2", id: "1bqluFL-_XdARE9kvEWsKJ-1Ismu0jeen" },
      { label: "Chapter 3", id: "1IgkdnsohvaL4s4zW-kNdJN9o8z59E_0N" },
      { label: "Chapter 4", id: "1uOibqJ45sh87egdR-1jBEYiJG045Nc12" },
      { label: "Chapter 5", id: "11m66UgROvhz6sLwQf_53uz3aU8IYjPeT" },
    ],
  },
  {
    title: "Adventures with the Shortiez",
    note: "Voice test with different character voices.",
    id: "1nmKdi3xAFQigvYTjxEI9UCviSSjKwzHD",
  },
];

export const AUDIO_FOLDER = driveFolder("1oxfic1jWG8HX3y9fjZYtx7ya6GealfHw");
