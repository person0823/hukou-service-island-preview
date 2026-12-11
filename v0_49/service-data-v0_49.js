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
    summary: "從其他鄉鎮市區搬到太平，國內遷徙可直接向遷入地戶政事務所申請。",
    eligibility: { status: "verified", text: "本人或戶長可申請；未成年人由法定代理人，或依規定由遷出、遷入地雙方戶長共同辦理。國內一般遷徙不必先回原戶籍地辦理遷出。由他鄉鎮市區遷入達 3 個月以上，應辦理遷入登記。" },
    receivingLocation: { status: "verified", text: "太平區戶政事務所（遷入地）。太平戶政 e 櫃檯列為臨櫃辦理。" },
    deadline: { status: "verified", label: "期限與提醒", text: "戶政司規定由他鄉鎮市區遷入達 3 個月以上應辦理；太平戶政 e 櫃檯申辦頁另列期限為 3 個月又 30 日。起算或個案期限有疑問時，請先洽太平戶政確認。無實際居住事實不得不實申請。" },
    processingTime: { status: "verified", text: "太平戶政 e 櫃檯列「隨到隨辦」；仍以文件審核及個案狀況為準。" },
    fee: { status: "pending", text: "登記規費待查核；如需換領證件或戶口名簿，費用依實際申請確認。" },
    inPerson: { status: "verified", summary: "一般國內遷入在太平臨櫃辦理；若要另立一戶，須另備符合規定的單獨立戶證明。" },
    documents: { general: [
      { id: "movein-old-book", label: "原戶籍地戶口名簿正本" },
      { id: "movein-new-book", label: "遷入地戶口名簿正本", note: "遷入他人戶內時，須附該戶戶口名簿。" },
      { id: "movein-person-id", label: "遷入者國民身分證、印章或簽名", note: "換領身分證的相片依戶政司規定；符合免附條件者除外。" },
      { id: "movein-applicant-id", label: "申請人國民身分證及印章或簽名" },
      { id: "movein-proxy", label: "委託辦理時的委託書及受託人國民身分證、印章或簽名", note: "僅委託他人時適用；遷入者相片依規定準備。" },
      { id: "movein-house-proof", label: "另立一戶時的單獨立戶證明", note: "依房屋權屬、租賃關係及居住事實，準備適用的證明文件；詳見戶政司說明。" },
      { id: "movein-minor-consent", label: "父或母單獨為未成年子女申辦時，另一方同意書", note: "依親權及法定代理情形適用。" }
    ], specialNote: "未成年子女遷徙須依其法定代理及戶長情形辦理；如涉及父母離婚、親權安排或另立一戶，請先洽戶政事務所核對文件。" },
    proxy: { status: "verified", text: "可委託他人辦理，須備委託書及受託人國民身分證、印章或簽名；遷入者換證相片依戶政司規定。" },
    onlineApplication: { status: "pending", text: "本次查核的太平戶政一般國內遷入服務為臨櫃辦理；未確認有符合本項的國內遷入線上服務。出境遷出線上申辦不是國內遷入服務。" },
    specialNote: "請依實際居住地辦理，不得只為設籍而申報未居住地址。太平戶政電話：04-2393-6767。",
    showSources: true,
    sources: [
      { id: "move-list", title: "太平戶政服務清單（第 2 頁）", publisher: "臺中市政府服務 e 櫃檯－太平戶政", url: "https://eservices.taichung.gov.tw/AdvSearch/Index/160/Metasearch/0?pageNo=2&pageNumber=10&Lv1Dept=387020000A&Lv2Dept=387023000A", checkedAt: "2026-12-11", note: "以 Lv1Dept=387020000A、Lv2Dept=387023000A 篩選；清單列有一般遷入及住址變更、分合戶服務。" },
      { id: "movein-local", title: "一般遷入登記臨櫃申辦頁", publisher: "臺中市政府服務 e 櫃檯－太平戶政", url: "https://eservices.taichung.gov.tw/AdvSearch/CaseInfo/160/Notices/020944/387023000A?isHandling=True&isLink=False", checkedAt: "2026-12-11" },
      { id: "movein-ris", title: "遷入登記申辦須知", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/documents/html/2/3/4/394.html", checkedAt: "2026-12-11" },
      { id: "movein-proof-ris", title: "遷入單獨成立一戶應備證明（常見問答 Q06）", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/documents/html/8/7/1/158_Q06.html", checkedAt: "2026-12-11" }
    ], lastVerified: "2026-12-11"
  },
  moveout: {
    id: "moveout", name: "遷出／遷入登記",
    summary: "國內搬家和出境遷出是不同案件；國內搬家通常直接向新地址的戶政事務所辦理。",
    eligibility: { status: "verified", text: "國內跨鄉鎮市區搬遷，向遷入地戶政事務所辦理遷入即可，不必先到原戶籍地辦遷出。出境遷出則適用於實際出境情形；出境 2 年以上依法應辦理遷出登記。" },
    receivingLocation: { status: "verified", text: "國內搬家：遷入地戶政事務所。出境遷出：戶籍地戶政事務所。太平戶政可受理遷入太平的國內案件。" },
    deadline: { status: "verified", label: "期限與提醒", text: "國內遷入達 3 個月以上應辦理；出境 2 年以上應辦理遷出登記。兩者適用情形不同，無實際居住或出境事實不得不實申請。" },
    processingTime: { status: "pending", text: "國內搬遷的太平戶政 e 櫃檯列隨到隨辦；出境遷出實際作業時間待確認。" },
    fee: { status: "pending", text: "登記規費待查核；證件或戶口名簿另項申請費用依實際申請確認。" },
    inPerson: { status: "verified", summary: "國內搬遷不需分別跑原戶籍地及新戶籍地；準備原戶口名簿，直接向新地址戶所辦理。出境遷出請依戶籍地戶所及出境證明規定辦理。" },
    documents: { general: [
      { id: "moveout-book", label: "當事人原戶籍地戶口名簿正本", note: "國內遷入另備遷入地戶口名簿；出境遷出依戶籍地戶所辦理。" },
      { id: "moveout-person-id", label: "遷徙者國民身分證、印章或簽名", note: "國內遷入換證及相片依戶政司規定。" },
      { id: "moveout-applicant-id", label: "申請人國民身分證及印章或簽名" },
      { id: "moveout-proxy", label: "委託辦理時的委託書及受託人證件、印章或簽名", note: "依案件類型及適用規定準備。" },
      { id: "moveout-minor-consent", label: "父或母單獨為未成年子女辦理時，另一方同意書", note: "未成年人的申請人資格依案件類型確認。" },
      { id: "moveout-house-proof", label: "國內遷入另立一戶時的單獨立戶證明", note: "依遷入地址及居住情況適用。" }
    ], specialNote: "國內遷徙與出境遷出不可混為一談。未成年子女案件及境外文件可能另有要求，請依個案洽戶政事務所。" },
    proxy: { status: "verified", text: "遷入及出境遷出可依規定委託辦理，須備委託書及受託人國民身分證、印章或簽名；未成年人案件另依其法定代理規定。" },
    onlineApplication: { status: "verified", text: "戶政司提供的是出境遷出線上申辦，限符合資格者（例如成年本人或戶長並持自然人憑證）；不適用國內搬家遷入。", url: "https://www.ris.gov.tw/apply-registration/app/awf060274/description" },
    specialNote: "國內搬家請向新地址戶所辦理；出境遷出請依實際出境情形選擇服務。太平戶政電話：04-2393-6767。",
    showSources: true,
    sources: [
      { id: "move-list-out", title: "太平戶政服務清單（遷入及相關臨櫃項目）", publisher: "臺中市政府服務 e 櫃檯－太平戶政", url: "https://eservices.taichung.gov.tw/AdvSearch/Index/160/Metasearch/0?pageNo=2&pageNumber=10&Lv1Dept=387020000A&Lv2Dept=387023000A", checkedAt: "2026-12-11" },
      { id: "moveout-domestic-ris", title: "遷入登記申辦須知（國內搬遷）", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/documents/html/2/3/4/394.html", checkedAt: "2026-12-11" },
      { id: "moveout-abroad-ris", title: "出境遷出登記申辦須知", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/documents/html/2/3/4/703.html", checkedAt: "2026-12-11" },
      { id: "moveout-online-ris", title: "線上申辦出境遷出注意事項", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/apply-registration/app/awf060274/description", checkedAt: "2026-12-11" }
    ], lastVerified: "2026-12-11"
  },
  address: {
    id: "address", name: "住址變更登記",
    summary: "仍住在太平區、但搬到區內另一地址，適用住址變更；搬到其他行政區則辦遷徙登記。",
    eligibility: { status: "verified", text: "在同一鄉鎮市區內變更住址達 3 個月以上，應辦理住址變更登記。搬到其他鄉鎮市區，改向遷入地辦理遷入登記。" },
    receivingLocation: { status: "verified", text: "戶籍地戶政事務所；太平區內住址變更可向太平區戶政事務所申請。" },
    deadline: { status: "verified", label: "期限與提醒", text: "同一行政區內變更住址達 3 個月以上應辦理。若另立一戶，須另備單獨立戶證明；無實際居住事實不得不實申請。" },
    processingTime: { status: "pending", text: "太平戶政個別作業時間待確認；e 櫃檯申辦頁列隨到隨辦，實際仍依文件審核及個案狀況。" },
    fee: { status: "pending", text: "登記規費待查核；換領證件或其他申請費用依實際情形確認。" },
    inPerson: { status: "verified", summary: "一般在太平區內搬家，向太平戶政辦理住址變更；變更至他人戶內時，另附該戶戶口名簿。" },
    documents: { general: [
      { id: "address-old-book", label: "原戶籍地戶口名簿正本" },
      { id: "address-new-book", label: "遷入地戶口名簿正本", note: "住址變更至他人戶內時，須附該戶戶口名簿。" },
      { id: "address-mover-id", label: "住址變更者國民身分證、印章或簽名", note: "換證相片依戶政司規定；符合免附條件者除外。" },
      { id: "address-applicant-id", label: "申請人國民身分證及印章或簽名" },
      { id: "address-house-proof", label: "另立新戶時的單獨立戶證明文件", note: "依房屋權屬、租賃及實際居住情形準備。" },
      { id: "address-minor-consent", label: "父或母單獨為未成年子女申辦時，另一方同意書", note: "依親權及法定代理情形適用。" },
      { id: "address-proxy", label: "委託辦理時的委託書及受託人證件", note: "受託人國民身分證、印章或簽名；被委託人相片依規定。" }
    ], specialNote: "太平區內搬家是住址變更；搬到其他鄉鎮市區是遷徙登記。無實際居住事實不得不實申請。" },
    proxy: { status: "verified", text: "可依規定委託他人辦理，備委託書、受託人國民身分證及印章或簽名；換證相片依規定準備。" },
    onlineApplication: { status: "pending", text: "本次查核的太平戶政住址變更服務為臨櫃辦理；尚未確認符合本項的線上申辦服務。" },
    specialNote: "另立新戶、未成年子女或租屋設籍的證明會依個案不同；申辦前可洽太平戶政 04-2393-6767。",
    showSources: true,
    sources: [
      { id: "address-list", title: "太平戶政服務清單（第 2 頁）", publisher: "臺中市政府服務 e 櫃檯－太平戶政", url: "https://eservices.taichung.gov.tw/AdvSearch/Index/160/Metasearch/0?pageNo=2&pageNumber=10&Lv1Dept=387020000A&Lv2Dept=387023000A", checkedAt: "2026-12-11", note: "清單列有「住址變更、分(合)戶登記」臨櫃項目；詳細頁網址未保留機關代碼，內容以全國規定交叉核對。" },
      { id: "address-local-detail", title: "住址變更、分(合)戶登記臨櫃申辦頁", publisher: "臺中市政府服務 e 櫃檯", url: "https://eservices.taichung.gov.tw/AdvSearch/CaseInfo/160/Notices/020946?isHandling=True&isLink=False", checkedAt: "2026-12-11", note: "由太平戶政篩選清單中的相符服務項目進入；詳細頁本身未標示承辦機關代碼。" },
      { id: "address-ris", title: "住址變更登記申辦須知", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/documents/html/2/3/4/395.html", checkedAt: "2026-12-11" }
    ], lastVerified: "2026-12-11"
  },
  separate: {
    id: "separate", name: "分戶／合戶登記",
    summary: "同一戶籍地址另立一戶是分戶；原本不同戶籍合併為一戶是合戶，兩者文件不同。",
    eligibility: { status: "verified", text: "同一戶籍地址內不同戶另立新戶或合併為一戶，應辦理分（合）戶登記。本人、戶長或符合條件的利害關係人可申請；未成年人依其法定代理人或分戶前、後戶長規定辦理。" },
    receivingLocation: { status: "verified", text: "戶籍地戶政事務所；在太平區申辦可洽太平區戶政事務所。" },
    deadline: { status: "pending", label: "重要提醒", text: "申請前先確認是分戶或合戶並備妥相應文件。夫妻及未成年子女不得在同一地址分為兩戶；未成年人不得單獨立戶。" },
    processingTime: { status: "pending", text: "辦理時間待確認，請洽受理戶政事務所。" },
    fee: { status: "pending", text: "登記規費待查核；如另申請證件或戶口名簿，費用依實際申請確認。" },
    inPerson: { status: "verified", summary: "以下文件分成分戶及合戶兩種情況；請依申辦類型準備，不是每案都要全部文件。" },
    documents: { general: [
      { id: "separate-split-book-id", label: "【分戶】分戶者戶口名簿、國民身分證及印章或簽名" },
      { id: "separate-split-proof", label: "【分戶】單獨立戶房屋證明文件", note: "依房屋權屬、租賃關係及實際居住情形準備；未成年子女不得單獨立戶。" },
      { id: "separate-merge-book-id", label: "【合戶】合戶者戶口名簿、國民身分證及印章或簽名" },
      { id: "separate-applicant-id", label: "申請人國民身分證及印章或簽名" },
      { id: "separate-minor-consent", label: "父或母單獨為未成年子女辦理時，另一方同意書", note: "分戶、合戶均依個案適用；未成年案件請先核對親權及法定代理關係。" },
      { id: "separate-proxy", label: "委託辦理時的委託書及受託人國民身分證、印章或簽名", note: "委託文件依規定備妥。" }
    ], specialNote: "夫妻及未成年子女不得在同一地址分為兩戶；未成年子女不得單獨立戶。父或母單獨申辦未成年子女案件，依規定須備另一方同意書。" },
    proxy: { status: "verified", text: "可依規定委託他人辦理，須備委託書及受託人國民身分證、印章或簽名。" },
    onlineApplication: { status: "pending", text: "太平戶政 e 櫃檯所列「住址變更、分(合)戶登記」為臨櫃辦理；本次未確認符合本項的線上申辦服務。" },
    specialNote: "分戶與合戶的文件不同，勾選清單以【分戶】及【合戶】標示。租屋另立一戶的證明依租賃及居住情形判定，建議先洽太平戶政。",
    showSources: true,
    sources: [
      { id: "separate-list", title: "太平戶政服務清單（住址變更、分合戶）", publisher: "臺中市政府服務 e 櫃檯－太平戶政", url: "https://eservices.taichung.gov.tw/AdvSearch/Index/160/Metasearch/0?pageNo=2&pageNumber=10&Lv1Dept=387020000A&Lv2Dept=387023000A", checkedAt: "2026-12-11" },
      { id: "separate-local-detail", title: "住址變更、分(合)戶登記臨櫃申辦頁", publisher: "臺中市政府服務 e 櫃檯", url: "https://eservices.taichung.gov.tw/AdvSearch/CaseInfo/160/Notices/020946?isHandling=True&isLink=False", checkedAt: "2026-12-11", note: "此詳細頁未標示承辦機關代碼；服務對應由太平戶政篩選清單建立。" },
      { id: "separate-ris", title: "分（合）戶登記申辦須知", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/documents/html/2/3/4/396.html", checkedAt: "2026-12-11" },
      { id: "separate-proof-ris", title: "遷入單獨成立一戶應備證明（常見問答 Q06）", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/documents/html/8/7/1/158_Q06.html", checkedAt: "2026-12-11" }
    ], lastVerified: "2026-12-11"
  },
  minor: {
    id: "minor", name: "未成年子女戶籍",
    summary: "替未成年子女遷徙或遷入祖父母戶籍，須依親權、法定代理及戶長情形確認，不能只看祖父母是否同意。",
    eligibility: { status: "verified", text: "未成年人遷徙依規定由法定代理人，或遷出、遷入地雙方戶長共同辦理；父或母單獨申辦時須提另一方同意書。父母離婚、共同或單獨行使負擔未成年子女權利義務等情形，應依個案文件確認。" },
    receivingLocation: { status: "verified", text: "國內遷入向遷入地戶政事務所辦理；遷出、遷入地戶長共同辦理等情形依戶政司規定。遷入太平可洽太平區戶政事務所。" },
    deadline: { status: "verified", label: "重要提醒", text: "由他鄉鎮市區遷入達 3 個月以上應辦理。遷入祖父母戶內仍須依父母親權、法定代理人及雙方戶長規定判斷，祖父母同意本身不一定足夠。" },
    processingTime: { status: "pending", text: "個案文件審查時間待確認，請先向太平戶政洽詢。" },
    fee: { status: "pending", text: "登記規費待查核；涉及證件換發時依實際申請確認。" },
    inPerson: { status: "verified", summary: "建議由父母或法定代理人先聯絡戶政事務所，說明孩子目前戶籍、預計遷入戶及親權安排，再確認應備文件。" },
    documents: { general: [
      { id: "minor-old-book", label: "子女原戶籍地戶口名簿正本" },
      { id: "minor-destination-book", label: "預定遷入戶的戶口名簿正本" },
      { id: "minor-child-id", label: "子女國民身分證（如已領有）及印章或簽名", note: "未滿 14 歲且未領身分證者，依規定免附身分證及相片。" },
      { id: "minor-parent-id", label: "申請法定代理人國民身分證及印章或簽名" },
      { id: "minor-consent", label: "父或母單獨申辦時，另一方同意書" },
      { id: "minor-proxy", label: "委託辦理時的委託書及受託人證件", note: "未成年人案件的申請資格仍須符合規定。" },
      { id: "minor-parental-proof", label: "涉及離婚、親權或監護安排時的相關證明文件", note: "文件依裁判、協議及個案狀況由戶政事務所確認。" }
    ], specialNote: "父母離婚、親權行使負擔或監護安排不同時，請先洽戶政事務所；不要只依祖父母同意自行判斷能否遷入。" },
    proxy: { status: "pending", text: "未成年人案件的申請人及是否可委託，須依法定代理、親權安排及案件文件確認；請先洽受理戶政事務所。" },
    onlineApplication: { status: "pending", text: "本次未確認適用未成年子女遷入祖父母戶籍情境的線上申辦服務；請依實際親權及戶籍狀況洽戶政事務所。" },
    specialNote: "未成年子女遷入祖父母戶籍涉及雙方戶長、父母法定代理權及親權安排。太平戶政電話：04-2393-6767；請先說明個案再準備文件。",
    showSources: true,
    sources: [
      { id: "minor-movein-ris", title: "遷入登記申辦須知", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/documents/html/2/3/4/394.html", checkedAt: "2026-12-11" },
      { id: "minor-separate-ris", title: "分（合）戶登記申辦須知", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/documents/html/2/3/4/396.html", checkedAt: "2026-12-11" },
      { id: "minor-consent-ris", title: "線上填寫委託書或共同監護人同意書注意事項", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/apply-registration/app/awf0602W1/description", checkedAt: "2026-12-11" },
      { id: "minor-local-list", title: "太平戶政服務清單（遷入及住址變更、分合戶）", publisher: "臺中市政府服務 e 櫃檯－太平戶政", url: "https://eservices.taichung.gov.tw/AdvSearch/Index/160/Metasearch/0?pageNo=2&pageNumber=10&Lv1Dept=387020000A&Lv2Dept=387023000A", checkedAt: "2026-12-11" }
    ], lastVerified: "2026-12-11"
  },
  renter: {
    id: "renter", name: "租屋與戶籍",
    summary: "租屋設籍須依實際居住、遷入他人戶內或另立一戶等情況判斷；屋主不能自行刪除房客戶籍。",
    eligibility: { status: "verified", text: "承租人實際搬入後依一般遷徙規定申請。遷入他人戶內與另立一戶所需證明不同；單獨立戶的租屋證明須依房屋關係及契約是否經法院或民間公證人公證等規定準備。" },
    receivingLocation: { status: "verified", text: "租屋地戶政事務所（遷入地）；太平租屋設籍可向太平區戶政事務所洽辦。" },
    deadline: { status: "verified", label: "重要提醒", text: "實際由他鄉鎮市區遷入達 3 個月以上應辦理。房客搬離但戶籍仍在原址時，屋主不得自行刪除；全戶遷離且符合無法催告等法定條件，須由戶政事務所查證、通知及依法處理。" },
    processingTime: { status: "pending", text: "依遷入、單獨立戶或全戶暫遷案件及查證程序不同；實際時間待個案確認。" },
    fee: { status: "pending", text: "登記規費待查核；如申請其他證件，費用依實際申請確認。" },
    inPerson: { status: "verified", summary: "房客設籍：依搬入地址申請遷入，若要另立一戶需另外符合證明條件。戶籍未遷出：先分辨原戶全戶遷離或僅一名戶內人口搬走，兩者處理程序不同。" },
    documents: { general: [
      { id: "renter-old-book", label: "原戶籍地戶口名簿正本" },
      { id: "renter-destination-book", label: "遷入地戶口名簿正本", note: "遷入房東或他人戶內時，附該戶戶口名簿。" },
      { id: "renter-id", label: "申請人及遷入者國民身分證、印章或簽名" },
      { id: "renter-lease", label: "租賃契約及居住或房屋證明（依案件適用）", note: "另立一戶時，公證租約及未公證租約所需佐證不同；並非每種租屋情形都可只憑租約另立一戶。" },
      { id: "renter-owner-proof", label: "未公證租約申請單獨立戶時，依規定檢附適用的所有權證明", note: "戶政司列有房屋權狀、最近一期已完稅房屋稅單、近 6 個月買賣契約等可用文件；個案依租賃關係確認。" },
      { id: "renter-proxy", label: "委託辦理時的委託書及受託人證件", note: "遷入案件依一般委託規定。" }
    ], specialNote: "房客全戶已遷離、去向不明且無法催告時，屋主可提出申請，由戶政事務所查證、通知並依法辦理全戶暫遷；若房客只是遷入他人戶內，應依能否查知現住地址等情況處理，並非屋主申請後立即遷出。" },
    proxy: { status: "verified", text: "遷入登記可依規定委託辦理，備委託書及受託人證件；屋主申請全戶暫遷等案件的資格及文件依專案規定辦理。" },
    onlineApplication: { status: "verified", text: "符合戶政司資格者可線上申辦「全戶戶籍暫遷至戶政事務所」；此為全戶遷離、無居住事實等法定案件，不是房東自行刪除房客戶籍，也不代表所有租屋案件適用。", url: "https://www.ris.gov.tw/apply-registration/app/awf06027A/description" },
    specialNote: "遷入他人戶內、租屋另立一戶及屋主申請全戶暫遷是不同案件。請先備妥租約並致電太平戶政 04-2393-6767 說明實際居住及戶籍狀況。",
    showSources: true,
    sources: [
      { id: "renter-proof-ris", title: "遷入單獨成立一戶應備證明（常見問答 Q06）", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/documents/html/8/7/1/158_Q06.html", checkedAt: "2026-12-11" },
      { id: "renter-moved-ris", title: "承租人搬走但戶籍未遷出（常見問答 Q04）", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/documents/html/8/7/1/158_Q04.html", checkedAt: "2026-12-11" },
      { id: "renter-taiping", title: "太平戶政逕遷戶所申請服務", publisher: "臺中市政府服務 e 櫃檯－太平戶政", url: "https://eservices.taichung.gov.tw/AdvSearch/CaseInfo/160/Notices/020553/387023000A?isHandling=True&isLink=False", checkedAt: "2026-12-11", note: "說明屋主申請後的現地查證、通知及法定催告程序；並非立即將戶籍遷出。" },
      { id: "renter-movein-ris", title: "遷入登記申辦須知", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/documents/html/2/3/4/394.html", checkedAt: "2026-12-11" },
      { id: "renter-online-ris", title: "線上申辦全戶戶籍暫遷注意事項", publisher: "內政部戶政司", url: "https://www.ris.gov.tw/apply-registration/app/awf06027A/description", checkedAt: "2026-12-11" }
    ], lastVerified: "2026-12-11"
  }

};
