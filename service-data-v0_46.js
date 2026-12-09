// Service guidance content is kept separate from the Three.js scene.
// Each source keeps its own recorded check date; paused automation does not refresh these values.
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
  },

  marriage: {
    id: "marriage", name: "結婚登記",
    summary: "國內結婚須完成戶政登記才生效；一般由雙方共同申請。",
    eligibility: { status: "verified", text: "一般由結婚雙方共同申請；民國97年5月22日以前已生效的婚姻，得由一方申請。" },
    receivingLocation: { status: "verified", text: "符合國內受理條件者，可至全國任一戶政事務所辦理。" },
    deadline: { status: "verified", label: "期限及提醒", before: "如需指定結婚登記日，可於指定日前 ", highlight: "3", after: " 個辦公日內先辦理；指定日不限辦公日。", text: "如需指定結婚登記日，可於指定日前3個辦公日內先辦理；指定日不限辦公日。" },
    processingTime: { status: "pending", text: "實際作業時間待確認；請向受理戶政事務所洽詢。" },
    fee: { status: "pending", text: "登記規費待查核；證件換發可能另有費用。" },
    inPerson: { status: "verified", summary: "一般國內結婚登記，雙方備妥正本到場辦理。" },
    documents: { general: [
      { id: "marriage-contract", label: "結婚書約正本", note: "須有雙方當事人資料及2位以上證人簽名或蓋章。" },
      { id: "marriage-ids", label: "雙方國民身分證、戶口名簿及印章或簽名" },
      { id: "marriage-photo", label: "雙方符合規格的相片或數位相片", note: "符合戶政司免繳條件者可免附。" }
    ], specialNote: "涉外、海外或大陸地區結婚文件規定不同；請先洽戶政事務所確認。" },
    proxy: { status: "verified", text: "有正當理由並經戶政事務所核准，才可書面委託他人辦理。" },
    onlineApplication: { status: "verified", text: "太平戶政提供結婚登記預約；預約不等於完成登記，仍須依預約說明辦理。", url: "https://eservices.taichung.gov.tw/AdvSearch/CaseInfo/160/Notices/202301050001?isHandling=True" },
    specialNote: "外籍或境外文件可能須驗證及附中文譯本，個案文件請先洽太平戶政。",
    sources: [
      { id: "marriage-ris", priority: 2, title: "結婚登記申辦須知", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/documents/html/2/3/1/383.html", checkedAt: "2026-12-09" },
      { id: "marriage-local", priority: 1, title: "太平戶政服務清單（含結婚登記預約）", publisher: "臺中市政府服務 e 櫃檯－太平戶政", url: "https://eservices.taichung.gov.tw/AdvSearch/Index/160/Metasearch/0?Lv1Dept=387020000A&Lv2Dept=387023000A", checkedAt: "2026-12-07", note: "清單已確認預約服務；太平個別臨櫃詳細頁未確認。" }
    ], lastVerified: "2026-12-07"
  },
  divorce: {
    id: "divorce", name: "離婚登記",
    summary: "協議離婚完成戶政登記才生效；法院裁判、調解或和解案件依其法律文件辦理。",
    eligibility: { status: "verified", text: "協議離婚由雙方共同申請；法院裁判確定、調解或和解成立者，一方可申請。" },
    receivingLocation: { status: "verified", text: "國內離婚可至全國任一戶政事務所辦理。" },
    deadline: { status: "verified", label: "申辦期限", before: "法院裁判、調解或和解案件線上申辦，須於確定後 ", highlight: "30", after: " 日內；協議離婚完成戶政登記才生效。", text: "法院裁判、調解或和解案件線上申辦，須於確定後30日內；協議離婚完成戶政登記才生效。" },
    processingTime: { status: "verified", text: "太平戶政 e 櫃檯列隨到隨辦；仍以文件審核及個案狀況為準。" },
    fee: { status: "pending", text: "登記規費待查核；證件或其他文件費用依實際申請確認。" },
    inPerson: { status: "verified", summary: "依協議離婚或法院裁判、調解等案件，攜帶相應文件辦理。" },
    documents: { general: [
      { id: "divorce-proof", label: "離婚協議書（2位以上證人簽名或蓋章），或法院判決及確定證明／調解或和解筆錄", note: "依案件類型擇一準備，不是每案都要同時備齊。" },
      { id: "divorce-books", label: "雙方戶口名簿及國民身分證正本" },
      { id: "divorce-signatures", label: "印章或簽名；證件換發所需相片依戶政司規定準備" }
    ], specialNote: "國外或大陸地區離婚文件另有驗證規定；未成年子女權利義務安排請一併確認。" },
    proxy: { status: "verified", text: "協議離婚須有正當理由並經戶政事務所核准，才可書面委託；其他案件請依案件文件向戶所確認。" },
    onlineApplication: { status: "verified", text: "法院裁判確定、調解或和解成立的離婚登記可依資格線上申辦；協議離婚不適用此線上服務。", url: "https://www.ris.gov.tw/apply-registration/app/awf060240/description" },
    specialNote: "離婚後冠姓者須依規定回復本姓；境外文件請先洽戶政事務所。",
    sources: [
      { id: "divorce-local", priority: 1, title: "離婚登記臨櫃申辦頁", publisher: "臺中市政府服務 e 櫃檯－太平戶政", url: "https://eservices.taichung.gov.tw/AdvSearch/CaseInfo/160/Notices/020935/387023000A?isHandling=True&isLink=False", checkedAt: "2026-12-06" },
      { id: "divorce-ris", priority: 2, title: "離婚登記申辦須知", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/documents/html/2/3/1/384.html", checkedAt: "2026-12-09" }
    ], lastVerified: "2026-12-07"
  },
  death: {
    id: "death", name: "死亡登記",
    summary: "親人死亡後，依死亡證明辦理死亡登記；法院宣告死亡則依裁判文件辦理。",
    eligibility: { status: "verified", text: "死亡登記由配偶、親屬、戶長、同居人、經理殮葬者或死亡者房屋／土地管理人申請；死亡宣告由聲請人或利害關係人申請。" },
    receivingLocation: { status: "verified", text: "可至全國任一戶政事務所辦理。" },
    deadline: { status: "verified", label: "申辦期限", before: "死亡事件發生或死亡事實確定後 ", highlight: "30", after: " 日內辦理。死亡宣告依法院裁判辦理。", text: "死亡事件發生或死亡事實確定後30日內辦理。死亡宣告依法院裁判辦理。" },
    processingTime: { status: "verified", text: "太平戶政 e 櫃檯列隨到隨辦；死亡證明正本查驗後留存。" },
    fee: { status: "verified", text: "太平戶政 e 櫃檯列：戶口名簿每份30元；配偶換領國民身分證每張50元。其他費用依實際申請確認。" },
    inPerson: { status: "verified", summary: "死亡登記與死亡宣告的證明文件不同，請依案件準備正本。" },
    documents: { general: [
      { id: "death-proof", label: "死亡證明書／相驗屍體證明書，或法院死亡宣告裁判及確定證明正本", note: "依案件類型擇一；正本查驗後留存。" },
      { id: "death-deceased-id", label: "死亡者國民身分證及戶口名簿" },
      { id: "death-applicant-id", label: "申請人國民身分證及印章或簽名" },
      { id: "death-spouse", label: "死亡者有配偶時，備配偶國民身分證及規格相片以辦理換證", note: "僅死亡者有配偶且須換證時適用。" },
      { id: "death-proxy", label: "委託辦理時，備委託書及受委託人身分證、印章或簽名", note: "僅委託他人申請時適用。" }
    ], specialNote: "國外、大陸地區或其他境外文件須依規定驗證及翻譯；死亡宣告不是一般死亡證明案件。" },
    proxy: { status: "verified", text: "申請人可委託他人辦理，備委託書及受委託人證件；死亡者本人不得再委託。" },
    onlineApplication: { status: "verified", text: "在國內死亡且有主管機關死亡通報資料（含法院死亡宣告確定）者，可依戶政司條件線上申辦；並非所有案件都適用。", url: "https://www.ris.gov.tw/apply-registration/app/awf060220/description" },
    specialNote: "境外死亡文件須依文件製作地辦理驗證及翻譯。",
    sources: [
      { id: "death-local", priority: 1, title: "死亡、死亡宣告登記臨櫃申辦頁", publisher: "臺中市政府服務 e 櫃檯－太平戶政", url: "https://eservices.taichung.gov.tw/AdvSearch/CaseInfo/160/Notices/020939/387023000A?isHandling=True&isLink=False", checkedAt: "2026-12-07" },
      { id: "death-ris", priority: 2, title: "死亡、死亡宣告登記申辦須知", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/documents/html/2/3/1/386.html", checkedAt: "2026-12-09" },
      { id: "death-online", priority: 2, title: "線上申辦死亡登記注意事項", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/apply-registration/app/awf060220/description", checkedAt: "2026-12-07" }
    ], lastVerified: "2026-12-07"
  },
  recognition: {
    id: "recognition", name: "認領登記",
    summary: "認領是生父與子女間的親子身分登記；一般、法院案件及單方申請所需文件不同。",
    eligibility: { status: "verified", text: "認領人可申請；認領人未申請時由被認領人申請，兩者均未申請時利害關係人可申請。" },
    receivingLocation: { status: "verified", text: "可至全國任一戶政事務所辦理。太平戶政個別申辦頁待確認。" },
    deadline: { status: "verified", label: "期限及提醒", before: "法院裁判、調解或和解確定案件線上申辦，須於確定後 ", highlight: "30", after: " 日內；其他案件依個別情形確認。", text: "法院裁判、調解或和解確定案件線上申辦，須於確定後30日內；其他案件依個別情形確認。" },
    processingTime: { status: "pending", text: "太平戶政個別作業時間待查核，請洽受理戶政事務所。" },
    fee: { status: "pending", text: "認領登記費用待查核；如另申請證件或戶口名簿可能另計。" },
    inPerson: { status: "verified", summary: "先依一般協同認領、單方認領、法院認領或撫育認領選擇相應證明。" },
    documents: { general: [
      { id: "recognition-consent", label: "一般認領：生父母共同提出認領同意書", note: "一般協同認領案件適用。" },
      { id: "recognition-dna", label: "生父單獨辦理：符合戶政司規定的 DNA 親子鑑定證明", note: "僅生父單獨以認領書申請時適用。" },
      { id: "recognition-court", label: "法院判決／調解認領文件，或撫育認領證明", note: "依認領成立方式擇備，不是每案都需要。" },
      { id: "recognition-id", label: "認領人身分證、印章或簽名及戶口名簿；被認領人戶口名簿及規格相片" },
      { id: "recognition-sign", label: "從父姓或約定未成年子女權利義務的約定書", note: "僅同時辦理相關約定時適用。" }
    ], specialNote: "以上文件依認領方式及個案條件擇備；生母婚姻關係、境外出生或外籍文件可能另有要求。太平戶政個別文件清單待確認，請先洽詢。" },
    proxy: { status: "verified", text: "有正當理由並經戶政事務所核准，得書面委託；須備委託書及受委託人證件。" },
    onlineApplication: { status: "verified", text: "限法院裁判、調解或和解確定案件；認領人及被認領人須為在臺現有戶籍國人，成年申請人須有自然人憑證，並於案件確定後30日內申請。", url: "https://www.ris.gov.tw/apply-registration/app/awf060205/description" },
    specialNote: "生母婚姻關係可能影響子女身分認定；此類案件及太平戶政個別文件請先洽戶所確認。",
    sources: [
      { id: "recognition-ris", priority: 2, title: "認領登記申辦須知", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/documents/html/2/3/1/380.html", checkedAt: "2026-12-09" },
      { id: "recognition-online", priority: 2, title: "線上申辦認領登記注意事項", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/apply-registration/app/awf060205/description", checkedAt: "2026-12-07" },
      { id: "recognition-local", priority: 1, title: "太平戶政機關篩選服務清單", publisher: "臺中市政府服務 e 櫃檯－太平戶政", url: "https://eservices.taichung.gov.tw/AdvSearch/Index/160/Metasearch/0?Lv1Dept=387020000A&Lv2Dept=387023000A", checkedAt: "2026-12-06", note: "認領個別詳細申辦頁尚未確認，未以其他區戶所資料替代。" }
    ], lastVerified: "2026-12-07"
  },
  adoption: {
    id: "adoption", name: "收養登記",
    summary: "收養須先經法院裁定認可；法院裁定確定後，再向戶政事務所辦理登記。",
    eligibility: { status: "verified", text: "收養人或被收養人可申請；無上述申請人時，利害關係人可申請。涉外或大陸地區案件另有法院認可程序。" },
    receivingLocation: { status: "verified", text: "可至全國任一戶政事務所辦理。太平戶政個別申辦頁待確認。" },
    deadline: { status: "verified", label: "申辦期限", before: "我國法院裁定確定後 ", highlight: "30", after: " 日內辦理。", text: "我國法院裁定確定後30日內辦理。" },
    processingTime: { status: "pending", text: "太平戶政個別作業時間待查核，請洽受理戶政事務所。" },
    fee: { status: "pending", text: "收養登記費用待查核；證件或戶口名簿等另項申請可能另計。" },
    inPerson: { status: "verified", summary: "一般收養登記以法院裁定確定文件為核心；先確認從姓約定及證件。" },
    documents: { general: [
      { id: "adoption-decree", label: "法院收養裁定書及裁定確定證明書" },
      { id: "adoption-ids", label: "申請人國民身分證、印章或簽名" },
      { id: "adoption-books", label: "收養人及被收養人戶口名簿、國民身分證及符合規格相片", note: "照片可依戶政司所列免繳條件辦理。" },
      { id: "adoption-surname", label: "養子女從姓約定書" }
    ], specialNote: "涉外或大陸地區收養另有法院認可及境外文件驗證要求；個案請先洽戶政事務所。" },
    proxy: { status: "verified", text: "可委託他人辦理，須備委託書及受委託人身分證、印章或簽名。" },
    onlineApplication: { status: "verified", text: "限法院裁判確定案件；收養人及被收養人須為在臺現有戶籍國人，申請人須為成年人並持自然人憑證，於裁定確定後30日內申請。", url: "https://www.ris.gov.tw/apply-registration/app/awf060261/description" },
    specialNote: "涉外或大陸地區案件另有法院認可及文件驗證要求。",
    sources: [
      { id: "adoption-ris", priority: 2, title: "收養登記申辦須知", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/documents/html/2/3/1/381.html", checkedAt: "2026-12-09" },
      { id: "adoption-online", priority: 2, title: "線上申辦收養登記注意事項", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/apply-registration/app/awf060261/description", checkedAt: "2026-12-07" },
      { id: "adoption-local", priority: 1, title: "太平戶政機關篩選服務清單", publisher: "臺中市政府服務 e 櫃檯－太平戶政", url: "https://eservices.taichung.gov.tw/AdvSearch/Index/160/Metasearch/0?Lv1Dept=387020000A&Lv2Dept=387023000A", checkedAt: "2026-12-06", note: "收養個別詳細申辦頁尚未確認，未以其他區戶所資料替代。" }
    ], lastVerified: "2026-12-07"
  }

};
