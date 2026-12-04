// Service guidance content is kept separate from the Three.js scene.
// Source check date: 2026-11-30 (Asia/Taipei).
export const serviceGuideSchema = Object.freeze({
  requiredFields: [
    "id", "name", "summary", "eligibility", "receivingLocation", "deadline",
    "processingTime", "fee", "inPerson", "documents", "proxy",
    "onlineApplication", "sources", "lastVerified"
  ],
  fieldStatus: ["verified", "pending"],
  documentGroups: ["general", "conditional"],
  documentModes: ["all", "any"]
});

// Source order for every service added to this data file:
// Taichung e-Cabinet (local handling) -> RIS (national rules) -> Taiping office (local supplement).
// City household convenience services supplement online entry points; official social posts are for temporary changes only.
export const sourcePriority = Object.freeze([
  { priority: 1, id: "taichung-eservices", title: "臺中市政府服務 e 櫃檯－太平戶政", checkedAt: "2026-11-30", url: "https://eservices.taichung.gov.tw/AdvSearch/Index/160/Metasearch/0?pageNo=2&pageNumber=10&Lv1Dept=387020000A&Lv2Dept=387023000A" },
  { priority: 2, id: "ris", title: "內政部戶政司全球資訊網", checkedAt: "2026-11-29", url: "https://www.ris.gov.tw/app/portal/" },
  { priority: 3, id: "taiping-office", title: "臺中市太平區戶政事務所官方網站", checkedAt: "2026-11-30", url: "https://www.htaiping.taichung.gov.tw/" },
  { priority: 4, id: "taichung-household-convenience", purpose: "線上服務與操作入口補充", url: "https://www.civil.taichung.gov.tw/" },
  { priority: 5, id: "official-social", purpose: "只查核臨時服務異動，不作為申辦規定依據", url: "https://www.taichung.gov.tw/10179/10239?Page=2&PageSize=30&type=8" }
]);

export const serviceGuides = {
  birth: {
    id: "birth",
    name: "新生兒出生登記",
    summary: "替新生兒辦理戶籍登記。一般臨櫃和線上申辦的方式不同，請依自己的情況選擇。",
    eligibility: {
      status: "verified",
      text: "臨櫃申請人可為父、母、祖父母、戶長、同居人或撫養人；無依兒童得由兒少福利機構申請；無上述申請人時，利害關係人亦可申請。可委託他人辦理。",
      sourceIds: ["ris-birth"]
    },
    receivingLocation: {
      status: "verified",
      text: "一般臨櫃可到新生兒戶籍地所屬縣市內任一戶政事務所辦理；例如戶籍在臺中市，可到臺中市任一戶政事務所，不是全國任選。新生兒與父或母設籍同戶且符合條件者，另可線上申辦。",
      sourceIds: ["taiping-eservices-detail", "ris-birth"]
    },
    deadline: { status: "verified", text: "新生兒出生日起 60 日內辦理。", sourceIds: ["taiping-eservices-detail", "ris-birth", "ris-online"] },
    processingTime: { status: "verified", text: "隨到隨辦。", sourceIds: ["taiping-eservices-detail"] },
    fee: { status: "pending", text: "待查核；目前核對的官方出生登記說明未明確列出本項費用。" },
    inPerson: {
      status: "verified",
      summary: "以下是一般臨櫃案件的基本文件；如有特殊情況，請先聯絡戶政事務所確認。",
      sourceIds: ["taiping-eservices-detail", "ris-birth"]
    },
    documents: {
      general: [
        { id: "birth-certificate", label: "出生證明書正本", note: "請確認新生兒姓名及從姓約定欄已填妥並由法定代理人確認；若出生證明書未載明從姓約定，另備子女從姓約定書。正本查驗後由戶政事務所留存。", sourceIds: ["taiping-eservices-detail", "ris-birth"] },
        { id: "household-book", label: "戶口名簿正本", sourceIds: ["taiping-eservices-detail", "ris-birth"] },
        { id: "applicant-id", label: "申請人國民身分證正本", sourceIds: ["taiping-eservices-detail", "ris-birth"] },
        { id: "seal-signature", label: "申請人印章或簽名", sourceIds: ["taiping-eservices-detail", "ris-birth"] }
      ],
      conditional: [],
      specialNote: "如有特殊身分、文件不齊全或其他個別情況，因應辦理方式可能不同，請先聯絡戶政事務所確認。"
    },
    proxy: {
      status: "verified",
      text: "臨櫃可委託他人辦理；須附委託書、受委託人國民身分證正本，以及受委託人印章或簽名。線上出生登記申請人須為新生兒父或母，不可將臨櫃委託規定直接套用至線上申辦。",
      sourceIds: ["taiping-eservices-detail", "ris-birth", "ris-online"]
    },
    onlineApplication: {
      status: "verified",
      url: "https://www.ris.gov.tw/apply-registration/app/awf060201/main",
      instructionsUrl: "https://www.ris.gov.tw/apply-registration/app/awf060201/description",
      eligibility: [
        "父母均為在臺現有戶籍的國人",
        "新生兒在臺出生，且設籍與父或母同戶",
        "申請人為新生兒父或母，並於出生日起 60 日內申請",
        "申請人持有自然人憑證或行動自然人憑證"
      ],
      notes: [
        "線上申辦不需提供紙本出生證明書；出生資料由國民健康署通報，戶政事務所查核後受理。",
        "婚生子女從姓約定或同時辦理原住民身分等情況，依線上申辦說明上傳所需約定文件。",
        "本頁不收集身分證字號、憑證、密碼或其他個資；請在確認符合資格後前往戶政司官方網站辦理。"
      ],
      sourceIds: ["ris-online", "ris-online-form"]
    },
    sources: [
      { id: "taiping-eservices-list", priority: 1, title: "太平戶政服務清單（第 2 頁，出生登記／臨櫃）", publisher: "臺中市政府服務 e 櫃檯", url: "https://eservices.taichung.gov.tw/AdvSearch/Index/160/Metasearch/0?pageNo=2&pageNumber=10&Lv1Dept=387020000A&Lv2Dept=387023000A", checkedAt: "2026-11-30", note: "機關篩選 Lv1Dept=387020000A、Lv2Dept=387023000A；第 2 頁第 4 筆列出出生登記，標示臨櫃辦理。" },
      { id: "taiping-eservices-detail", priority: 1, title: "出生登記臨櫃申辦詳細頁", publisher: "臺中市政府服務 e 櫃檯－民政局／太平戶政", url: "https://eservices.taichung.gov.tw/AdvSearch/CaseInfo/160/Notices/020929?isHandling=True&isLink=False", checkedAt: "2026-11-30", note: "由太平戶政篩選清單中的出生登記項目點入；列有應備文件、流程、隨到隨辦、出生日起 60 日及戶籍地縣市任一戶所受理規定。" },
      { id: "taiping-eservices-contact", priority: 1, title: "太平戶政承辦機關與聯絡資訊", publisher: "臺中市政府服務 e 櫃檯－太平戶政", url: "https://eservices.taichung.gov.tw/AdvSearch/Promoter/160/counter/020001/387023000A", checkedAt: "2026-11-30", note: "承辦機關民政局－太平戶政；電話 04-2393-6767；地址臺中市太平區大源路 2 之 18 號。" },
      { id: "ris-birth", priority: 2, title: "出生登記－戶政業務申辦須知", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/documents/html/2/3/1/379.html", checkedAt: "2026-11-30", note: "作為全國法規及申辦規則交叉核對來源。" },
      { id: "taiping-birth", priority: 3, title: "太平戶政官方網站－戶籍登記資訊", publisher: "臺中市太平區戶政事務所", url: "https://www.htaiping.taichung.gov.tw/1728155/post", checkedAt: "2026-11-30", note: "補充在地資訊；本次出生登記規定以 e 櫃檯該機關詳細申辦頁為優先。" },
      { id: "ris-online", priority: 2, title: "線上申辦出生登記注意事項", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/apply-registration/app/awf060201/description", checkedAt: "2026-11-30" },
      { id: "ris-online-form", priority: 2, title: "線上申辦出生登記", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/apply-registration/app/awf060201/main", checkedAt: "2026-11-30" },
      { id: "taichung-convenience", priority: 4, title: "臺中市戶政便民資訊服務", publisher: "臺中市政府民政局", url: "https://www.civil.taichung.gov.tw/", checkedAt: "2026-11-30", note: "作為線上服務及跨機關便民服務的補充入口。" }
    ],
    lastVerified: "2026-11-30"
  }
};
