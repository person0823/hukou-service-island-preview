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
  },
  movein: {
    id: "movein", name: "遷入登記",
    compactCard: true,
    summary: "搬到太平，直接向遷入地戶政事務所辦理；不必先回原戶籍地辦遷出。",
    eligibility: { status: "verified", text: "本人或戶長可申請；未成年子女依親權及法定代理規定辦理。" },
    receivingLocation: { status: "verified", text: "太平區戶政事務所（遷入地），臨櫃辦理。" },
    deadline: { status: "verified", label: "申辦期限", parts: [{ text: "由其他鄉鎮市區遷入達 " }, { highlight: "3 個月", after: "以上，應辦理遷入登記。" }], supplement: "太平戶政 e 櫃檯另列「3 個月又 30 日」；適用起算請向太平戶政確認。須有實際居住事實。" },
    processingTime: { status: "verified", text: "隨到隨辦（太平戶政 e 櫃檯）。" },
    fee: { status: "pending", text: "登記規費待查核；證件或戶口名簿費用依實際申請確認。" },
    inPerson: { status: "verified", summary: "另立一戶時，須備符合規定的單獨立戶證明。" },
    documents: { general: [
      { id: "movein-old-book", label: "原戶籍地戶口名簿正本" },
      { id: "movein-new-book", label: "遷入地戶口名簿正本", note: "遷入他人戶內時，須附該戶戶口名簿。" },
      { id: "movein-person-id", label: "遷入者國民身分證、印章或簽名", note: "換領身分證的相片依戶政司規定；符合免附條件者除外。" },
      { id: "movein-applicant-id", label: "申請人國民身分證及印章或簽名" },
      { id: "movein-proxy", label: "委託辦理時的委託書及受託人國民身分證、印章或簽名", note: "僅委託他人時適用；遷入者相片依規定準備。" },
      { id: "movein-house-proof", label: "另立一戶時的單獨立戶證明", note: "依房屋權屬、租賃關係及居住事實，準備適用的證明文件；詳見戶政司說明。" },
      { id: "movein-minor-consent", label: "父或母單獨為未成年子女申辦時，另一方同意書", note: "依親權及法定代理情形適用。" }
    ], specialNote: "未成年子女遷徙須依其法定代理及戶長情形辦理；如涉及父母離婚、親權安排或另立一戶，請先洽戶政事務所核對文件。" },
    proxy: { status: "verified", text: "可委託；備委託書及受託人身分證、印章或簽名。" },
    onlineApplication: { status: "pending", text: "尚未確認太平戶政提供國內遷入線上服務；目前依臨櫃方式辦理。" },
    specialNote: "未成年子女、另立一戶或居住證明有疑問時，洽太平戶政 04-2393-6767。",
    sources: [
      { id: "move-list", title: "太平戶政服務清單（第 2 頁）", publisher: "臺中市政府服務 e 櫃檯－太平戶政", url: "https://eservices.taichung.gov.tw/AdvSearch/Index/160/Metasearch/0?pageNo=2&pageNumber=10&Lv1Dept=387020000A&Lv2Dept=387023000A", checkedAt: "2026-12-11", note: "以 Lv1Dept=387020000A、Lv2Dept=387023000A 篩選；清單列有一般遷入及住址變更、分合戶服務。" },
      { id: "movein-local", title: "一般遷入登記臨櫃申辦頁", publisher: "臺中市政府服務 e 櫃檯－太平戶政", url: "https://eservices.taichung.gov.tw/AdvSearch/CaseInfo/160/Notices/020944/387023000A?isHandling=True&isLink=False", checkedAt: "2026-12-11" },
      { id: "movein-ris", title: "遷入登記申辦須知", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/documents/html/2/3/4/394.html", checkedAt: "2026-12-11" },
      { id: "movein-proof-ris", title: "遷入單獨成立一戶應備證明（常見問答 Q06）", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/documents/html/8/7/1/158_Q06.html", checkedAt: "2026-12-11" }
    ], lastVerified: "2026-12-11"
  },
  moveout: {
    id: "moveout", name: "遷出／遷入登記",
    compactCard: true,
    summary: "國內搬家向新地址戶所辦理遷入；出境遷出是另一種登記。",
    eligibility: { status: "verified", text: "國內搬家按遷入地辦理；出境案件依實際出境情形申請。" },
    receivingLocation: { status: "verified", text: "國內搬家：遷入地戶所。出境遷出：戶籍地戶所。" },
    deadline: { status: "verified", label: "申辦期限", parts: [{ text: "國內遷入達 " }, { highlight: "3 個月", after: "以上應辦理；出境 " }, { highlight: "2 年", after: "以上應辦理遷出登記。" }] },
    processingTime: { status: "pending", text: "出境遷出作業時間待查核。" },
    fee: { status: "pending", text: "登記規費待查核；其他證件費用依實際申請確認。" },
    inPerson: { status: "verified", summary: "國內遷入請備原戶口名簿；出境遷出依戶籍地戶所規定備件。" },
    documents: { general: [
      { id: "moveout-book", label: "當事人原戶籍地戶口名簿正本", note: "國內遷入另備遷入地戶口名簿；出境遷出依戶籍地戶所辦理。" },
      { id: "moveout-person-id", label: "遷徙者國民身分證、印章或簽名", note: "國內遷入換證及相片依戶政司規定。" },
      { id: "moveout-applicant-id", label: "申請人國民身分證及印章或簽名" },
      { id: "moveout-proxy", label: "委託辦理時的委託書及受託人證件、印章或簽名", note: "依案件類型及適用規定準備。" },
      { id: "moveout-minor-consent", label: "父或母單獨為未成年子女辦理時，另一方同意書", note: "未成年人的申請人資格依案件類型確認。" },
      { id: "moveout-house-proof", label: "國內遷入另立一戶時的單獨立戶證明", note: "依遷入地址及居住情況適用。" }
    ], specialNote: "國內遷徙與出境遷出不可混為一談。未成年子女案件及境外文件可能另有要求，請依個案洽戶政事務所。" },
    proxy: { status: "verified", text: "可依案件規定委託，備委託書及受託人證件；未成年人另依親權及法定代理規定辦理。" },
    onlineApplication: { status: "verified", text: "僅出境遷出可依資格線上申辦；不適用國內搬家。", url: "https://www.ris.gov.tw/apply-registration/app/awf060274/description" },
    specialNote: "出境遷出與國內遷徙的資格及文件不同，請勿混用。",
    sources: [
      { id: "move-list-out", title: "太平戶政服務清單（遷入及相關臨櫃項目）", publisher: "臺中市政府服務 e 櫃檯－太平戶政", url: "https://eservices.taichung.gov.tw/AdvSearch/Index/160/Metasearch/0?pageNo=2&pageNumber=10&Lv1Dept=387020000A&Lv2Dept=387023000A", checkedAt: "2026-12-11" },
      { id: "moveout-domestic-ris", title: "遷入登記申辦須知（國內搬遷）", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/documents/html/2/3/4/394.html", checkedAt: "2026-12-11" },
      { id: "moveout-abroad-ris", title: "出境遷出登記申辦須知", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/documents/html/2/3/4/703.html", checkedAt: "2026-12-11" },
      { id: "moveout-online-ris", title: "線上申辦出境遷出注意事項", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/apply-registration/app/awf060274/description", checkedAt: "2026-12-11" }
    ], lastVerified: "2026-12-11"
  },
  address: {
    id: "address", name: "住址變更登記",
    compactCard: true,
    summary: "在太平區內搬家辦住址變更；搬到其他行政區則辦遷入。",
    eligibility: { status: "verified", text: "適用於同一鄉鎮市區內實際變更住址。" },
    receivingLocation: { status: "verified", text: "戶籍地戶政事務所；太平區內可至太平戶政辦理。" },
    deadline: { status: "verified", label: "申辦期限", parts: [{ text: "同一鄉鎮市區內變更住址達 " }, { highlight: "3 個月", after: "以上，應辦理住址變更。" }], supplement: "搬到其他鄉鎮市區，改辦遷入登記；須有實際居住事實。" },
    processingTime: { status: "pending", text: "待查核；e 櫃檯詳細頁列隨到隨辦，太平個別適用情形尚待確認。" },
    fee: { status: "pending", text: "登記規費待查核；換領證件費用依實際申請確認。" },
    inPerson: { status: "verified", summary: "變更至他人戶內時，另附該戶戶口名簿；另立新戶須備相關證明。" },
    documents: { general: [
      { id: "address-old-book", label: "原戶籍地戶口名簿正本" },
      { id: "address-new-book", label: "遷入地戶口名簿正本", note: "住址變更至他人戶內時，須附該戶戶口名簿。" },
      { id: "address-mover-id", label: "住址變更者國民身分證、印章或簽名", note: "換證相片依戶政司規定；符合免附條件者除外。" },
      { id: "address-applicant-id", label: "申請人國民身分證及印章或簽名" },
      { id: "address-house-proof", label: "另立新戶時的單獨立戶證明文件", note: "依房屋權屬、租賃及實際居住情形準備。" },
      { id: "address-minor-consent", label: "父或母單獨為未成年子女申辦時，另一方同意書", note: "依親權及法定代理情形適用。" },
      { id: "address-proxy", label: "委託辦理時的委託書及受託人證件", note: "受託人國民身分證、印章或簽名；被委託人相片依規定。" }
    ], specialNote: "太平區內搬家是住址變更；搬到其他鄉鎮市區是遷徙登記。無實際居住事實不得不實申請。" },
    proxy: { status: "verified", text: "可委託辦理；備委託書及受託人身分證、印章或簽名。" },
    onlineApplication: { status: "pending", text: "尚未確認太平戶政提供本項線上申辦服務；目前依臨櫃方式辦理。" },
    specialNote: "另立新戶或未成年子女案件，文件依個案條件不同。",
    sources: [
      { id: "address-list", title: "太平戶政服務清單（第 2 頁）", publisher: "臺中市政府服務 e 櫃檯－太平戶政", url: "https://eservices.taichung.gov.tw/AdvSearch/Index/160/Metasearch/0?pageNo=2&pageNumber=10&Lv1Dept=387020000A&Lv2Dept=387023000A", checkedAt: "2026-12-11", note: "清單列有「住址變更、分(合)戶登記」臨櫃項目；詳細頁網址未保留機關代碼，內容以全國規定交叉核對。" },
      { id: "address-local-detail", title: "住址變更、分(合)戶登記臨櫃申辦頁", publisher: "臺中市政府服務 e 櫃檯", url: "https://eservices.taichung.gov.tw/AdvSearch/CaseInfo/160/Notices/020946?isHandling=True&isLink=False", checkedAt: "2026-12-11", note: "由太平戶政篩選清單中的相符服務項目進入；詳細頁本身未標示承辦機關代碼。" },
      { id: "address-ris", title: "住址變更登記申辦須知", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/documents/html/2/3/4/395.html", checkedAt: "2026-12-11" }
    ], lastVerified: "2026-12-11"
  },
  separate: {
    id: "separate", name: "分戶／合戶登記",
    compactCard: true,
    summary: "同一地址另立新戶是分戶；不同戶籍合併為一戶是合戶。",
    eligibility: { status: "verified", text: "本人、戶長或符合條件的利害關係人可申請；未成年人依規定由法定代理人或相關戶長辦理。" },
    receivingLocation: { status: "verified", text: "戶籍地戶政事務所；太平區案件可至太平戶政辦理。" },
    deadline: { status: "pending", label: "重要提醒", text: "夫妻及未成年子女不得在同一地址分為兩戶；未成年人不得單獨立戶。" },
    processingTime: { status: "pending", text: "辦理時間待查核。" },
    fee: { status: "pending", text: "登記規費待查核；其他證件費用依實際申請確認。" },
    inPerson: { status: "verified", summary: "分戶與合戶文件不同，請依案件類型準備下方對應項目。" },
    documents: { general: [
      { id: "separate-split-book-id", label: "【分戶】分戶者戶口名簿、國民身分證及印章或簽名" },
      { id: "separate-split-proof", label: "【分戶】單獨立戶房屋證明文件", note: "依房屋權屬、租賃關係及實際居住情形準備；未成年子女不得單獨立戶。" },
      { id: "separate-merge-book-id", label: "【合戶】合戶者戶口名簿、國民身分證及印章或簽名" },
      { id: "separate-applicant-id", label: "申請人國民身分證及印章或簽名" },
      { id: "separate-minor-consent", label: "父或母單獨為未成年子女辦理時，另一方同意書", note: "分戶、合戶均依個案適用；未成年案件請先核對親權及法定代理關係。" },
      { id: "separate-proxy", label: "委託辦理時的委託書及受託人國民身分證、印章或簽名", note: "委託文件依規定備妥。" }
    ], specialNote: "夫妻及未成年子女不得在同一地址分為兩戶；未成年子女不得單獨立戶。父或母單獨申辦未成年子女案件，依規定須備另一方同意書。" },
    proxy: { status: "verified", text: "可依規定委託；備委託書及受託人身分證、印章或簽名。" },
    onlineApplication: { status: "pending", text: "尚未確認本項線上申辦服務；太平戶政 e 櫃檯列為臨櫃辦理。" },
    specialNote: "租屋另立一戶須符合單獨立戶證明規定；清單以【分戶】及【合戶】標示。",
    sources: [
      { id: "separate-list", title: "太平戶政服務清單（住址變更、分合戶）", publisher: "臺中市政府服務 e 櫃檯－太平戶政", url: "https://eservices.taichung.gov.tw/AdvSearch/Index/160/Metasearch/0?pageNo=2&pageNumber=10&Lv1Dept=387020000A&Lv2Dept=387023000A", checkedAt: "2026-12-11" },
      { id: "separate-local-detail", title: "住址變更、分(合)戶登記臨櫃申辦頁", publisher: "臺中市政府服務 e 櫃檯", url: "https://eservices.taichung.gov.tw/AdvSearch/CaseInfo/160/Notices/020946?isHandling=True&isLink=False", checkedAt: "2026-12-11", note: "此詳細頁未標示承辦機關代碼；服務對應由太平戶政篩選清單建立。" },
      { id: "separate-ris", title: "分（合）戶登記申辦須知", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/documents/html/2/3/4/396.html", checkedAt: "2026-12-11" },
      { id: "separate-proof-ris", title: "遷入單獨成立一戶應備證明（常見問答 Q06）", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/documents/html/8/7/1/158_Q06.html", checkedAt: "2026-12-11" }
    ], lastVerified: "2026-12-11"
  },
  minor: {
    id: "minor", name: "未成年子女戶籍",
    compactCard: true,
    summary: "未成年子女遷戶籍，須依親權、法定代理及戶長規定辦理。",
    eligibility: { status: "verified", text: "由法定代理人，或依規定由遷出、遷入地雙方戶長辦理；父或母單獨申請須附另一方同意書。" },
    receivingLocation: { status: "verified", text: "國內遷入向遷入地戶政事務所辦理；遷入太平可至太平戶政。" },
    deadline: { status: "verified", label: "申辦期限及提醒", parts: [{ text: "由其他鄉鎮市區遷入達 " }, { highlight: "3 個月", after: "以上，應辦理遷入登記。" }], supplement: "遷入祖父母戶籍仍須符合親權及法定代理規定，祖父母同意不代表必然符合。" },
    processingTime: { status: "pending", text: "個案審查時間待查核。" },
    fee: { status: "pending", text: "登記規費待查核；換領證件費用依實際申請確認。" },
    inPerson: { status: "verified", summary: "請依子女現戶籍及親權安排準備文件；父母離婚或親權安排不同時，文件須按個案核對。" },
    documents: { general: [
      { id: "minor-old-book", label: "子女原戶籍地戶口名簿正本" },
      { id: "minor-destination-book", label: "預定遷入戶的戶口名簿正本" },
      { id: "minor-child-id", label: "子女國民身分證（如已領有）及印章或簽名", note: "未滿 14 歲且未領身分證者，依規定免附身分證及相片。" },
      { id: "minor-parent-id", label: "申請法定代理人國民身分證及印章或簽名" },
      { id: "minor-consent", label: "父或母單獨申辦時，另一方同意書" },
      { id: "minor-proxy", label: "委託辦理時的委託書及受託人證件", note: "未成年人案件的申請資格仍須符合規定。" },
      { id: "minor-parental-proof", label: "涉及離婚、親權或監護安排時的相關證明文件", note: "文件依裁判、協議及個案狀況由戶政事務所確認。" }
    ], specialNote: "父母離婚、親權行使負擔或監護安排不同時，請先洽戶政事務所；不要只依祖父母同意自行判斷能否遷入。" },
    proxy: { status: "pending", text: "委託資格依親權及法定代理情形判定，尚待個案確認。" },
    onlineApplication: { status: "pending", text: "尚未確認適用本項情境的線上申辦服務。" },
    specialNote: "父母離婚、親權或監護安排不同時，請先洽太平戶政 04-2393-6767。",
    sources: [
      { id: "minor-movein-ris", title: "遷入登記申辦須知", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/documents/html/2/3/4/394.html", checkedAt: "2026-12-11" },
      { id: "minor-separate-ris", title: "分（合）戶登記申辦須知", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/documents/html/2/3/4/396.html", checkedAt: "2026-12-11" },
      { id: "minor-consent-ris", title: "線上填寫委託書或共同監護人同意書注意事項", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/apply-registration/app/awf0602W1/description", checkedAt: "2026-12-11" },
      { id: "minor-local-list", title: "太平戶政服務清單（遷入及住址變更、分合戶）", publisher: "臺中市政府服務 e 櫃檯－太平戶政", url: "https://eservices.taichung.gov.tw/AdvSearch/Index/160/Metasearch/0?pageNo=2&pageNumber=10&Lv1Dept=387020000A&Lv2Dept=387023000A", checkedAt: "2026-12-11" }
    ], lastVerified: "2026-12-11"
  },
  renter: {
    id: "renter", name: "租屋與戶籍",
    compactCard: true,
    summary: "租屋設籍與房客搬離後戶籍未遷出，是兩種不同案件。",
    eligibility: { status: "verified", text: "實際搬入後申請遷入；另立一戶須符合房屋及居住證明條件。" },
    receivingLocation: { status: "verified", text: "租屋地遷入地戶所；戶籍未遷出問題向戶籍地戶所申請。" },
    deadline: { status: "verified", label: "期限及提醒", parts: [{ text: "由其他鄉鎮市區遷入達 " }, { highlight: "3 個月", after: "以上，應辦理遷入登記。" }], supplement: "屋主不能自行刪除房客戶籍；全戶遷離與戶內人口遷入他戶，處理程序不同。" },
    processingTime: { status: "pending", text: "全戶暫遷涉及查證及通知，處理時間待個案確認。" },
    fee: { status: "pending", text: "登記規費待查核；其他證件費用依實際申請確認。" },
    inPerson: { status: "verified", summary: "遷入他人戶內時附該戶戶口名簿；另立一戶依租賃與居住證明準備。" },
    documents: { general: [
      { id: "renter-old-book", label: "原戶籍地戶口名簿正本" },
      { id: "renter-destination-book", label: "遷入地戶口名簿正本", note: "遷入房東或他人戶內時，附該戶戶口名簿。" },
      { id: "renter-id", label: "申請人及遷入者國民身分證、印章或簽名" },
      { id: "renter-lease", label: "租賃契約及居住或房屋證明（依案件適用）", note: "另立一戶時，公證租約及未公證租約所需佐證不同；並非每種租屋情形都可只憑租約另立一戶。" },
      { id: "renter-owner-proof", label: "未公證租約申請單獨立戶時，依規定檢附適用的所有權證明", note: "戶政司列有房屋權狀、最近一期已完稅房屋稅單、近 6 個月買賣契約等可用文件；個案依租賃關係確認。" },
      { id: "renter-proxy", label: "委託辦理時的委託書及受託人證件", note: "遷入案件依一般委託規定。" }
    ], specialNote: "房客全戶已遷離、去向不明且無法催告時，屋主可提出申請，由戶政事務所查證、通知並依法辦理全戶暫遷；若房客只是遷入他人戶內，應依能否查知現住地址等情況處理，並非屋主申請後立即遷出。" },
    proxy: { status: "verified", text: "遷入可依規定委託；屋主申請全戶暫遷須符合該項申請資格。" },
    onlineApplication: { status: "verified", text: "符合資格的全戶遷離案件可線上申請暫遷至戶所；不是屋主自行刪除戶籍。", url: "https://www.ris.gov.tw/apply-registration/app/awf06027A/description" },
    specialNote: "全戶遷離由戶所查證、通知並依法處理，不會因屋主申請就立即遷出。",
    sources: [
      { id: "renter-proof-ris", title: "遷入單獨成立一戶應備證明（常見問答 Q06）", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/documents/html/8/7/1/158_Q06.html", checkedAt: "2026-12-11" },
      { id: "renter-moved-ris", title: "承租人搬走但戶籍未遷出（常見問答 Q04）", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/documents/html/8/7/1/158_Q04.html", checkedAt: "2026-12-11" },
      { id: "renter-taiping", title: "太平戶政逕遷戶所申請服務", publisher: "臺中市政府服務 e 櫃檯－太平戶政", url: "https://eservices.taichung.gov.tw/AdvSearch/CaseInfo/160/Notices/020553/387023000A?isHandling=True&isLink=False", checkedAt: "2026-12-11", note: "說明屋主申請後的現地查證、通知及法定催告程序；並非立即將戶籍遷出。" },
      { id: "renter-movein-ris", title: "遷入登記申辦須知", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/documents/html/2/3/4/394.html", checkedAt: "2026-12-11" },
      { id: "renter-online-ris", title: "線上申辦全戶戶籍暫遷注意事項", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/apply-registration/app/awf06027A/description", checkedAt: "2026-12-11" }
    ], lastVerified: "2026-12-11"
  }
,
  idfirst: {
    id: "idfirst", name: "國民身分證初領", compactCard: true,
    summary: "第一次申請國民身分證；初設戶籍時同時申領，受理地點另有規定。",
    eligibility: { status: "verified", text: "年滿14歲本人親辦；未滿14歲由法定代理人辦理，當事人須到場核對人貌。" },
    receivingLocation: { status: "verified", text: "一般初領可至全國任一戶政事務所；初設戶籍同時申領，向戶籍地戶所辦理。" },
    deadline: { status: "verified", label: "申請提醒", parts: [{ text: "未滿 " }, { highlight: "14 歲", after: "由法定代理人申請；相片依檔存及核對規定可能免重新繳交。" }] },
    processingTime: { status: "verified", text: "太平戶政 e 櫃檯列為隨到隨辦。" },
    fee: { status: "verified", text: "每張新臺幣50元。" },
    inPerson: { status: "verified", summary: "年滿14歲本人申請；未滿14歲依規定由法定代理人辦理，申請人及當事人文件依年齡準備。" },
    documents: { general: [
      { id: "idfirst-applicant-id", label: "戶口名簿正本或貼有照片的身分證明文件" },
      { id: "idfirst-photo", label: "近2年符合規格的相片1張或數位相片", note: "近2年檔存相片經戶所核對人貌相符者，得免重新繳交。" },
      { id: "idfirst-signature", label: "本人印章或簽名" },
      { id: "idfirst-minor-guardian", label: "未滿14歲：法定代理人身分證及印章或簽名", note: "當事人須親自到場核對人貌；法定代理人無法共同辦理時，依規定備妥同意文件。" }
    ] },
    proxy: { status: "verified", text: "年滿14歲須本人親辦；未滿14歲由法定代理人辦理，或依規定委託直系血親尊親屬代辦。" },
    onlineApplication: { status: "verified", text: "初領登記須至戶政事務所辦理；數位相片可依戶政司影像上傳服務處理，這不等於完成初領申請。" },
    specialNote: "初設戶籍登記同時申領者，應向戶籍地戶政事務所申請。相片是否可沿用由戶政事務所依檔案及人貌核對。",
    sources: [
      { id: "id-taiping-list", title: "太平戶政服務清單第2頁－國民身分證", publisher: "臺中市政府服務 e 櫃檯", url: "https://eservices.taichung.gov.tw/AdvSearch/Index/160/Metasearch/0?pageNo=2&pageNumber=10&Lv1Dept=387020000A&Lv2Dept=387023000A", checkedAt: "2026-12-11", note: "以 Lv1Dept=387020000A、Lv2Dept=387023000A 篩選；第2頁列出國民身分證臨櫃服務。" },
      { id: "id-taiping-detail", title: "太平戶政國民身分證申辦詳細頁", publisher: "臺中市政府服務 e 櫃檯－太平戶政", url: "https://eservices.taichung.gov.tw/AdvSearch/CaseInfo/160/Notices/020952?isHandling=True&isLink=False", checkedAt: "2026-12-11", note: "由太平戶政篩選清單的國民身分證項目點入；列有受理地點、文件、規費及隨到隨辦。" },
      { id: "id-ris", title: "請領（初補換）國民身分證申辦須知", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/documents/html/2/3/5/388.html", checkedAt: "2026-12-11" },
      { id: "id-fees", title: "太平戶政戶政規費一覽表", publisher: "臺中市太平區戶政事務所", url: "https://www.htaiping.taichung.gov.tw/1520715/1520757/1520758/1520761/1578504/post", checkedAt: "2026-12-11" },
      { id: "id-photo-upload", title: "國民身分證影像上傳服務", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/app/portal/765", checkedAt: "2026-12-11" }
    ], lastVerified: "2026-12-11"
  },
  idlost: {
    id: "idlost", name: "國民身分證補領", compactCard: true,
    summary: "身分證遺失可先掛失，再依規定至戶政事務所補領。",
    eligibility: { status: "verified", text: "年滿14歲本人親辦；未滿14歲由法定代理人辦理，當事人須到場核對人貌。" },
    receivingLocation: { status: "verified", text: "全國任一戶政事務所均可辦理補領。" },
    deadline: { status: "verified", label: "申請提醒", parts: [{ text: "未滿 " }, { highlight: "14 歲", after: "由法定代理人辦理；掛失後仍須另辦補領。" }] },
    processingTime: { status: "verified", text: "太平戶政 e 櫃檯列為隨到隨辦。" },
    fee: { status: "verified", text: "每張新臺幣200元。" },
    inPerson: { status: "verified", summary: "補領須至戶政事務所申請；可先透過戶政司掛失服務通報遺失。" },
    documents: { general: [
      { id: "idlost-applicant-id", label: "戶口名簿正本或貼有照片的身分證明文件" },
      { id: "idlost-photo", label: "近2年符合規格的相片1張或數位相片", note: "近2年檔存相片經戶所核對人貌相符者，得免重新繳交。" },
      { id: "idlost-signature", label: "本人印章或簽名" },
      { id: "idlost-minor-guardian", label: "未滿14歲：法定代理人身分證及印章或簽名", note: "當事人須到場核對人貌；代理文件依實際親權及法定代理情形準備。" }
    ] },
    proxy: { status: "verified", text: "年滿14歲本人辦理；未滿14歲依規定由法定代理人辦理。補領與掛失為不同程序。" },
    onlineApplication: { status: "verified", text: "可使用戶政司24小時線上服務辦理掛失；掛失不等於補領，補領仍須至戶政事務所。", url: "https://www.ris.gov.tw/apply-idCardChange/app/aw070402/main" },
    specialNote: "遺失後請儘速掛失。戶政司說明，掛失紀錄供外界查證；遺失證件於補領新證後始失其效力。",
    sources: [
      { id: "id-taiping-list", title: "太平戶政服務清單第2頁－國民身分證", publisher: "臺中市政府服務 e 櫃檯", url: "https://eservices.taichung.gov.tw/AdvSearch/Index/160/Metasearch/0?pageNo=2&pageNumber=10&Lv1Dept=387020000A&Lv2Dept=387023000A", checkedAt: "2026-12-11" },
      { id: "id-taiping-detail", title: "太平戶政國民身分證申辦詳細頁", publisher: "臺中市政府服務 e 櫃檯－太平戶政", url: "https://eservices.taichung.gov.tw/AdvSearch/CaseInfo/160/Notices/020952?isHandling=True&isLink=False", checkedAt: "2026-12-11" },
      { id: "id-ris", title: "請領（初補換）國民身分證申辦須知", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/documents/html/2/3/5/388.html", checkedAt: "2026-12-11" },
      { id: "id-loss-faq", title: "國民身分證遺失如何掛失－常見問答 Q12", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/documents/html/8/7/1/158_Q012.html", checkedAt: "2026-12-11" },
      { id: "id-loss-online", title: "國民身分證掛失暨撤銷掛失（免自然人憑證）", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/apply-idCardChange/app/aw070402/main", checkedAt: "2026-12-11" },
      { id: "id-fees", title: "太平戶政戶政規費一覽表", publisher: "臺中市太平區戶政事務所", url: "https://www.htaiping.taichung.gov.tw/1520715/1520757/1520758/1520761/1578504/post", checkedAt: "2026-12-11" }
    ], lastVerified: "2026-12-11"
  },
  idchange: {
    id: "idchange", name: "國民身分證換領", compactCard: true,
    summary: "身分證毀損、換照片或戶籍登記事項變更時，依換領原因辦理。",
    eligibility: { status: "verified", text: "本人申請或依規定書面委託；更換相片及部分特殊情形須本人親辦。" },
    receivingLocation: { status: "verified", text: "一般毀損可至全國任一戶所；因戶籍登記內容變更換證，向辦理該登記的戶所申請。" },
    deadline: { status: "verified", label: "申請提醒", text: "換領受理地點及是否須本人到場，依換領原因判定。" },
    processingTime: { status: "verified", text: "太平戶政 e 櫃檯列為隨到隨辦。" },
    fee: { status: "verified", text: "一般換領每張新臺幣50元；特殊免收情形依個案規定確認。" },
    inPerson: { status: "verified", summary: "依換領原因準備原證及相片；是否可委託與受理地點不同，請先核對個案類型。" },
    documents: { general: [
      { id: "idchange-old-card", label: "原國民身分證" },
      { id: "idchange-photo", label: "近2年符合規格的相片1張或數位相片（依案件適用）", note: "符合戶政司檔存相片及本人到場核對等免附條件者，得免重新繳交。" },
      { id: "idchange-signature", label: "本人印章或簽名" },
      { id: "idchange-proxy", label: "委託辦理：委託書及受託人身分證、印章或簽名", note: "更換相片及法規指定情形須本人親辦。" },
      { id: "idchange-minor", label: "未成年人：法定代理人身分證及相關同意文件（依案件適用）" }
    ] },
    proxy: { status: "verified", text: "一般換領得由本人或書面委託辦理；更換相片者須本人親辦，部分特殊案件亦有本人到場要求。" },
    onlineApplication: { status: "verified", text: "目前未確認有適用一般換領案件的全程線上申辦；請依換領原因至受理戶所辦理。" },
    specialNote: "因戶籍登記異動換證，應向辦理該項登記的戶政事務所申請；毀損、污損或更換相片的本人到場規則依戶政司規定。",
    sources: [
      { id: "id-taiping-list", title: "太平戶政服務清單第2頁－國民身分證", publisher: "臺中市政府服務 e 櫃檯", url: "https://eservices.taichung.gov.tw/AdvSearch/Index/160/Metasearch/0?pageNo=2&pageNumber=10&Lv1Dept=387020000A&Lv2Dept=387023000A", checkedAt: "2026-12-11" },
      { id: "id-taiping-detail", title: "太平戶政國民身分證申辦詳細頁", publisher: "臺中市政府服務 e 櫃檯－太平戶政", url: "https://eservices.taichung.gov.tw/AdvSearch/CaseInfo/160/Notices/020952?isHandling=True&isLink=False", checkedAt: "2026-12-11" },
      { id: "id-ris", title: "請領（初補換）國民身分證申辦須知", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/documents/html/2/3/5/388.html", checkedAt: "2026-12-11" },
      { id: "id-fees", title: "太平戶政戶政規費一覽表", publisher: "臺中市太平區戶政事務所", url: "https://www.htaiping.taichung.gov.tw/1520715/1520757/1520761/1578504/post", checkedAt: "2026-12-11" }
    ], lastVerified: "2026-12-11"
  },
  name: {
    id: "name", name: "姓名變更登記", compactCard: true,
    summary: "依姓名條例所列事由，辦理改姓、改名、更改姓名或更正本名。",
    eligibility: { status: "verified", text: "須符合姓名條例事由；成年由本人申請，未成年人由法定代理人申請，單方辦理須附他方同意書。" },
    receivingLocation: { status: "verified", text: "一般案件可至全國任一戶政事務所；撤銷原姓名變更，向原辦理戶所申請。" },
    deadline: { status: "verified", label: "重要提醒", parts: [{ text: "以「字義粗俗不雅、音譯過長或特殊原因」申請改名，最多 " }, { highlight: "3 次", after: "；其他事由依姓名條例分別判斷。" }] },
    processingTime: { status: "verified", text: "太平戶政 e 櫃檯列為隨到隨辦，不含查證時間。" },
    fee: { status: "pending", text: "姓名登記本身規費待查核；如同時換發身分證，每張50元。" },
    inPerson: { status: "verified", summary: "太平戶政清單列臨櫃辦理；應依改姓、改名或更改姓名事由提出相應證明。" },
    documents: { general: [
      { id: "name-applicant-id", label: "申請人國民身分證、印章或簽名" },
      { id: "name-household-book", label: "當事人戶口名簿及國民身分證（未領證者免附）" },
      { id: "name-reason-proof", label: "符合申請事由的證明文件", note: "例如同名、親屬關係、改名事由或法定身分變更證明；依申請原因擇備，不是每項都要檢附。" },
      { id: "name-photo", label: "涉及換發身分證時的相片或數位相片", note: "依身分證相片規格及檔存照片免附條件辦理。" },
      { id: "name-minor-consent", label: "未成年人：法定代理人文件；單方申請時附他方同意書" }
    ] },
    proxy: { status: "pending", text: "未成年人由法定代理人申請；一般成年人委託資格及文件依個案與官方規定確認。" },
    onlineApplication: { status: "verified", text: "太平戶政 e 櫃檯列為臨櫃申辦；未確認有一般姓名變更全程線上申辦。" },
    specialNote: "姓名變更依事由及法定次數限制；14歲以上申請者另依規定查核不得申請情形。原住民族傳統姓名及未成年人案件適用規定不同。",
    sources: [
      { id: "name-taiping-list", title: "太平戶政服務清單第3頁－改姓、改名、更改姓名或更正本名", publisher: "臺中市政府服務 e 櫃檯", url: "https://eservices.taichung.gov.tw/AdvSearch/Index/160/Metasearch/0?pageNo=3&pageNumber=10&Lv1Dept=387020000A&Lv2Dept=387023000A", checkedAt: "2026-12-11", note: "同一篩選條件；第3頁第4項，清單顯示臨櫃辦理。" },
      { id: "name-taiping-detail", title: "改姓、改名、更改姓名或更正本名申辦詳細頁", publisher: "臺中市政府服務 e 櫃檯－太平戶政清單項目", url: "https://eservices.taichung.gov.tw/AdvSearch/CaseInfo/160/Notices/020953?isHandling=True&isLink=False", checkedAt: "2026-12-11", note: "由太平戶政篩選清單第3頁項目點入；詳細頁更新日期2026/03/18。" },
      { id: "name-ris-faq", title: "改名規定及應備證件－戶政司常見問答 Q02", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/documents/html/8/7/1/158_Q02.html", checkedAt: "2026-12-11" },
      { id: "name-law", title: "姓名條例及相關法規", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/documents/html/2/1/95.html", checkedAt: "2026-12-11" }
    ], lastVerified: "2026-12-11"
  },
  correction: {
    id: "correction", name: "戶籍資料更正", compactCard: true,
    summary: "原戶籍登載確有錯誤時，提出證明文件申請更正；原資料正確而想改名，應辦姓名變更。",
    eligibility: { status: "verified", text: "本人申請；本人不能或不申請時，得由原申請人或利害關係人依規定申請。" },
    receivingLocation: { status: "verified", text: "原則向現戶籍地戶政事務所申請。" },
    deadline: { status: "verified", label: "重要提醒", text: "更正須證明原登載錯誤；證明種類依更正項目及原因判斷，並非每案都適用同一文件。" },
    processingTime: { status: "pending", text: "待查核；戶政司申辦須知未列一般作業天數。" },
    fee: { status: "pending", text: "待查核；目前核對的戶政司申辦須知未列本項規費。" },
    inPerson: { status: "verified", summary: "依更正項目提出足以證明錯誤的原始資料或正式證明文件。" },
    documents: { general: [
      { id: "correction-applicant-id", label: "申請人國民身分證及印章或簽名" },
      { id: "correction-subject-docs", label: "當事人國民身分證及戶口名簿", note: "以利害關係人申請者，依規定得免附戶口名簿。" },
      { id: "correction-proof", label: "足以證明登載錯誤的文件", note: "依案件可能採原始戶籍資料、原始身分證、學校或出生證明、法院文件等；按更正原因擇備。" },
      { id: "correction-interest", label: "利害關係人申請：利害關係證明文件" },
      { id: "correction-proxy", label: "委託辦理：委託書及受託人身分證、印章或簽名" }
    ] },
    proxy: { status: "verified", text: "可委託他人辦理，依規定檢附委託書及受託人證件。" },
    onlineApplication: { status: "pending", text: "尚未確認太平戶政有本項全程線上申辦；依戶政司須知向戶籍地戶所申請。" },
    specialNote: "一般戶籍資料更正的太平戶政個別申辦頁尚未確認；涉及出生年月日、姓名或親子關係等特殊項目，文件及受理規則可能不同，請先洽戶政事務所。",
    sources: [
      { id: "correction-ris", title: "更正登記申辦須知", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/documents/html/2/3/6/393.html", checkedAt: "2026-12-11" },
      { id: "correction-taiping-list", title: "太平戶政服務清單第3頁－姓名相關綜合服務（非一般戶籍資料更正）", publisher: "臺中市政府服務 e 櫃檯", url: "https://eservices.taichung.gov.tw/AdvSearch/Index/160/Metasearch/0?pageNo=3&pageNumber=10&Lv1Dept=387020000A&Lv2Dept=387023000A", checkedAt: "2026-12-11", note: "清單列有姓名變更／更正本名綜合服務，未將其視為一般戶籍資料更正的個別申辦規定。" }
    ], lastVerified: "2026-12-11"
  }
};
