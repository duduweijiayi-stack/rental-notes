const properties = [
  {
    id: "baolong-city-1",
    name: "宝龙城市广场1号",
    status: "待看",
    rent: "¥3,700/月",
    layout: "二室一厅 / 85m²",
    location: "13 层 · 南向 · 电梯",
    commute: "2.5km；自行车 15 分钟；电动车 9 分钟",
    score: "4.0",
    tags: ["电梯", "南向", "直线距离近", "水电待确认"],
    photos: [{ src: "assets/houses/baolong-city-1-room.jpeg", label: "房间" }],
    note: "公寓比较新，楼下就是美食城，距离上班地点近；但离 7 号线地铁站约 1.3 公里，价格偏高。水电性质需要重点确认。",
    pros: ["比较新", "公寓下面就是美食城", "到英冠悦创中心直线距离近"],
    cons: ["离 7 号线地铁站 1.3 公里", "价格偏高"],
    questions: ["确认究竟是民水民电还是商水商电", "水电费标准", "押金和付款方式", "房间和户型照片待补充"],
    visit: "待看。重点确认实际步行/骑行路线、噪音和楼下商业是否影响居住。"
  },
  {
    id: "baolong-city-2",
    name: "宝龙城市广场2号",
    status: "待看",
    rent: "¥3,800/月",
    layout: "二室一厅 / 83m²",
    location: "4 层 · 南向 · 电梯",
    commute: "同宝龙城市广场1号",
    score: "3.8",
    tags: ["电梯", "南向", "商水商电", "价格偏高"],
    photos: [{ src: "assets/houses/baolong-city-2-room.jpeg", label: "房间" }],
    note: "整体条件和宝龙城市广场1号接近，楼层更低，但租金更高，需要和1号横向比较。",
    pros: ["参考宝龙城市广场1号优点", "有电梯", "楼层相对更低"],
    cons: ["价格偏高", "商水商电"],
    questions: ["具体通勤路线是否和1号完全一致", "水电费标准", "房间和户型照片待补充"],
    visit: "待看。重点比较它和宝龙城市广场1号的楼层、采光、噪音、价格差异。"
  },
  {
    id: "beigan-eryuan-1",
    name: "北干一苑1号",
    status: "待看",
    rent: "¥3,500/月",
    layout: "二室一厅 / 77m²",
    location: "5 层 · 南向 · 步梯",
    commute: "6.3km；电动车 25 分钟；距 2 号线杭发厂站 527m",
    score: "3.9",
    tags: ["民水民电", "近2号线", "步梯5楼", "老房温馨"],
    photos: [{ src: "assets/houses/beigan-yiyuan-1-room.jpeg", label: "房间" }],
    note: "温馨老黄风，格局像老家，民水民电；主要顾虑是步梯 5 楼。",
    pros: ["温馨老黄风", "格局像老家", "民水民电", "距离 2 号线杭发厂地铁站 527m"],
    cons: ["步梯 5 楼"],
    questions: ["爬楼体感是否能接受", "楼道采光和安全感", "房屋维护情况"],
    visit: "待看。建议实际走一遍楼梯，并确认电动车路线。"
  },
  {
    id: "beigan-eryuan-2",
    name: "北干一苑2号",
    status: "待看",
    rent: "¥3,200/月",
    layout: "一室一厅 / 52m²",
    location: "3 层 · 南向 · 步梯",
    commute: "同北干一苑1号",
    score: "4.1",
    tags: ["民水民电", "装修新", "比较干净", "户型略怪"],
    photos: [
      { src: "assets/houses/beigan-yiyuan-2-room.jpeg", label: "房间" },
      { src: "assets/houses/beigan-yiyuan-2-layout.jpeg", label: "户型" }
    ],
    note: "装修新、比较干净，价格也更低；缺点是户型略怪，审美一般。",
    pros: ["装修新", "比较干净", "民水民电", "价格相对低"],
    cons: ["户型略怪", "审美一般"],
    questions: ["户型实际动线是否方便", "采光和收纳", "房间和户型照片待补充"],
    visit: "待看。可以和北干一苑1号一起看，重点比较空间感和楼层体感。"
  },
  {
    id: "zhongan-mingcaicheng",
    name: "众安・明彩城",
    status: "待看",
    rent: "¥3,225/月",
    layout: "二室一厅 / 面积待补充",
    location: "楼层朝向待补充 · 电梯",
    commute: "5.3km；距 7 号线新汉路 A 口 395m",
    score: "4.2",
    tags: ["电梯", "装修新", "近7号线", "无灶台"],
    photos: [{ src: "assets/houses/zhongan-mingcaicheng-room.jpeg", label: "房间" }],
    note: "装修新，通勤方便，还有一个小房间可以放花；主要问题是没有灶台。",
    pros: ["装修新", "通勤方便", "有一个小房间可以放花", "距离 7 号线新汉路 A 口 395m"],
    cons: ["没有灶台"],
    questions: ["建筑面积和朝向", "楼层", "是否可以增加电磁炉或其他做饭方案"],
    visit: "待看。重点确认厨房条件是否能接受，以及实际通勤路线。"
  }
];

const allowedStatuses = ["待看", "已看", "重点候选", "已淘汰"];
const storageKey = "rentalDashboardState.v4";
const dataVersionKey = "rentalDashboardDataVersion";
const dataVersion = "excel-2026-05-29-restored-2";

function storageGet(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function storageSet(key, value) {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch {
    // The page still works if this browser blocks local file storage.
    return false;
  }
}

function storageRemove(key) {
  try {
    localStorage.removeItem(key);
  } catch {
    // Ignore storage access failures.
  }
}

if (storageGet(dataVersionKey) !== dataVersion) {
  storageRemove("rentalDashboardState");
  storageRemove("rentalDashboardState.v2");
  storageRemove("rentalDashboardState.v3");
  storageRemove(storageKey);
  storageSet(dataVersionKey, dataVersion);
}

function readSavedState() {
  try {
    return JSON.parse(storageGet(storageKey) || "{}");
  } catch {
    storageRemove(storageKey);
    return {};
  }
}

const savedState = readSavedState();
const savedCustomProperties = Array.isArray(savedState.__customProperties)
  ? savedState.__customProperties
  : [];

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function splitItems(value) {
  return String(value || "")
    .split(/[\n,，、；;]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function normalizePhotos(photos) {
  if (!Array.isArray(photos)) return [];
  return photos
    .filter((photo) => photo && photo.src)
    .map((photo, index) => ({
      src: String(photo.src),
      label: String(photo.label || `图片${index + 1}`)
    }));
}

function normalizeProperty(property) {
  return {
    id: String(property.id || `custom-${Date.now()}`),
    name: String(property.name || "未命名房源"),
    status: allowedStatuses.includes(property.status) ? property.status : "待看",
    rent: String(property.rent || "待补充"),
    layout: String(property.layout || "待补充"),
    location: String(property.location || "待补充"),
    commute: String(property.commute || "待补充"),
    tags: Array.isArray(property.tags) ? property.tags.map(String).filter(Boolean) : [],
    photos: normalizePhotos(property.photos),
    note: String(property.note || "新添加的待看房源，细节可以之后继续补充。"),
    pros: Array.isArray(property.pros) ? property.pros.map(String).filter(Boolean) : [],
    cons: Array.isArray(property.cons) ? property.cons.map(String).filter(Boolean) : [],
    questions: Array.isArray(property.questions) ? property.questions.map(String).filter(Boolean) : [],
    visit: String(property.visit || "待看。"),
    feeling: String(property.feeling || ""),
    custom: Boolean(property.custom)
  };
}

savedCustomProperties.forEach((property) => {
  const normalized = normalizeProperty({ ...property, custom: true });
  if (!properties.some((item) => item.id === normalized.id)) {
    properties.push(normalized);
  }
});

properties.forEach((property) => {
  const saved = savedState[property.id];
  if (!saved) return;
  if (allowedStatuses.includes(saved.status)) property.status = saved.status;
  property.feeling = saved.feeling || "";
});

if (properties.every((property) => !allowedStatuses.includes(property.status))) {
  properties.forEach((property) => {
    property.status = "待看";
  });
  storageRemove(storageKey);
}

let activeStatus = "已看";
let activeId = "";

const homeView = document.querySelector("#homeView");
const categoryView = document.querySelector("#categoryView");
const propertyList = document.querySelector("#propertyList");
const statusSelect = document.querySelector("#statusSelect");
const feelingInput = document.querySelector("#feelingInput");
const imageModal = document.querySelector("#imageModal");
const modalImage = document.querySelector("#modalImage");
const modalCaption = document.querySelector("#modalCaption");
const propertyModal = document.querySelector("#propertyModal");
const propertyForm = document.querySelector("#propertyForm");
const formMessage = document.querySelector("#formMessage");

function statusCount(status) {
  return properties.filter((item) => item.status === status).length;
}

function categoryItems() {
  return properties.filter((item) => item.status === activeStatus);
}

function renderOverview() {
  document.querySelector("#seenCount").textContent = statusCount("已看");
  document.querySelector("#todoCount").textContent = statusCount("待看");
  document.querySelector("#shortlistCount").textContent = statusCount("重点候选");
  document.querySelector("#rejectedCount").textContent = statusCount("已淘汰");
}

function openCategory(status) {
  activeStatus = status;
  const items = categoryItems();
  activeId = items[0]?.id || "";
  homeView.classList.add("hidden");
  categoryView.classList.remove("hidden");
  renderCategory();
}

function backHome() {
  categoryView.classList.add("hidden");
  homeView.classList.remove("hidden");
}

function renderCategory() {
  const items = categoryItems();
  document.querySelector("#categoryTitle").textContent = activeStatus;
  document.querySelector("#visibleCount").textContent = `${items.length} 套`;

  if (items.length === 0) {
    propertyList.innerHTML = `<div class="empty-state">这一类还没有房源。</div>`;
    clearDetail();
    return;
  }

  propertyList.innerHTML = items
    .map(
      (item) => `
        <button class="property-card ${item.id === activeId ? "active" : ""}" type="button" data-id="${item.id}">
          <h3>${escapeHtml(item.name)}</h3>
        </button>
      `
    )
    .join("");

  renderDetail();
}

function fillList(selector, values) {
  document.querySelector(selector).innerHTML = values.map((value) => `<li>${escapeHtml(value)}</li>`).join("");
}

function clearDetail() {
  document.querySelector("#detailStatus").textContent = activeStatus;
  document.querySelector("#detailName").textContent = "暂无房源";
  document.querySelector("#editPanel").classList.add("hidden");
  document.querySelector("#detailNote").textContent = "这个分类里暂时还没有内容。";
  document.querySelector("#detailRent").textContent = "—";
  document.querySelector("#detailLayout").textContent = "—";
  document.querySelector("#detailLocation").textContent = "—";
  document.querySelector("#detailCommute").textContent = "—";
  document.querySelector("#detailTags").innerHTML = "";
  document.querySelector("#detailPhotos").innerHTML = "";
  document.querySelector("#detailPros").innerHTML = "";
  document.querySelector("#detailCons").innerHTML = "";
  document.querySelector("#detailQuestions").innerHTML = "";
  document.querySelector("#detailVisit").textContent = "";
  document.querySelector("#detailFeeling").textContent = "";
}

function renderDetail() {
  const item = properties.find((property) => property.id === activeId) || categoryItems()[0];
  if (!item) return;

  document.querySelector("#editPanel").classList.remove("hidden");
  document.querySelector("#detailStatus").textContent = item.status;
  document.querySelector("#detailName").textContent = item.name;
  document.querySelector("#detailNote").textContent = item.note;
  statusSelect.value = item.status;
  feelingInput.value = item.feeling || "";
  document.querySelector("#detailRent").textContent = item.rent;
  document.querySelector("#detailLayout").textContent = item.layout;
  document.querySelector("#detailLocation").textContent = item.location;
  document.querySelector("#detailCommute").textContent = item.commute;
  document.querySelector("#detailTags").innerHTML = item.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("");
  document.querySelector("#detailPhotos").innerHTML = (item.photos || [])
    .map(
      (photo) => `
        <figure>
          <button class="photo-button" type="button" data-src="${escapeHtml(photo.src)}" data-caption="${escapeHtml(`${item.name} · ${photo.label}`)}">
            <img src="${escapeHtml(photo.src)}" alt="${escapeHtml(`${item.name}${photo.label}`)}" />
          </button>
          <figcaption>${escapeHtml(photo.label)}</figcaption>
        </figure>
      `
    )
    .join("");
  document.querySelector("#detailVisit").textContent = item.visit;
  document.querySelector("#detailFeeling").textContent = item.feeling || "还没有填写。";
  fillList("#detailPros", item.pros);
  fillList("#detailCons", item.cons);
  fillList("#detailQuestions", item.questions);
}

function persistState() {
  const state = {
    __customProperties: properties
      .filter((property) => property.custom)
      .map((property) => ({
        ...property,
        custom: true
      }))
  };

  properties.forEach((property) => {
    state[property.id] = {
      status: property.status,
      feeling: property.feeling || ""
    };
  });

  return storageSet(storageKey, JSON.stringify(state));
}

function saveCurrentProperty() {
  const item = properties.find((property) => property.id === activeId);
  if (!item) return;

  const nextStatus = statusSelect.value;
  item.status = nextStatus;
  item.feeling = feelingInput.value.trim();
  const saved = persistState();
  if (!saved) {
    alert("这次内容没有成功保存。通常是图片太大或浏览器空间满了，可以少放几张图片再试。");
  }
  renderOverview();

  if (nextStatus !== activeStatus) {
    activeStatus = nextStatus;
    const items = categoryItems();
    activeId = item.id;
    document.querySelector("#categoryTitle").textContent = activeStatus;
    if (!items.some((property) => property.id === activeId)) {
      activeId = items[0]?.id || "";
    }
  }

  renderCategory();
}

function markCurrentAsSeen() {
  statusSelect.value = "已看";
  saveCurrentProperty();
}

function moveCurrentProperty(status) {
  statusSelect.value = status;
  saveCurrentProperty();
}

function openImageModal(src, caption) {
  modalImage.src = src;
  modalImage.alt = caption;
  modalCaption.textContent = caption;
  imageModal.classList.remove("hidden");
  imageModal.setAttribute("aria-hidden", "false");
}

function closeImageModal() {
  imageModal.classList.add("hidden");
  imageModal.setAttribute("aria-hidden", "true");
  modalImage.src = "";
}

function openPropertyModal() {
  formMessage.textContent = "";
  propertyForm.reset();
  propertyModal.classList.remove("hidden");
  propertyModal.setAttribute("aria-hidden", "false");
  document.querySelector("#newName").focus();
}

function closePropertyModal() {
  propertyModal.classList.add("hidden");
  propertyModal.setAttribute("aria-hidden", "true");
  propertyForm.reset();
  formMessage.textContent = "";
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function resizeImageFile(file) {
  const dataUrl = await readFileAsDataUrl(file);
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => {
      const maxSide = 1400;
      const scale = Math.min(1, maxSide / Math.max(image.width, image.height));
      const width = Math.max(1, Math.round(image.width * scale));
      const height = Math.max(1, Math.round(image.height * scale));
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const context = canvas.getContext("2d");
      context.drawImage(image, 0, 0, width, height);
      resolve(canvas.toDataURL("image/jpeg", 0.76));
    };
    image.onerror = () => resolve(dataUrl);
    image.src = dataUrl;
  });
}

async function photosFromInput(input) {
  const files = Array.from(input.files || []).filter((file) => file.type.startsWith("image/")).slice(0, 6);
  const photos = [];
  for (const [index, file] of files.entries()) {
    const src = await resizeImageFile(file);
    photos.push({ src, label: file.name || `图片${index + 1}` });
  }
  return photos;
}

function createCustomId(name) {
  const safeName = String(name || "")
    .trim()
    .toLowerCase()
    .replace(/[^\w\u4e00-\u9fa5]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 28);
  return `custom-${Date.now()}-${safeName || "rental"}`;
}

async function addProperty(event) {
  event.preventDefault();
  const submitButton = propertyForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  formMessage.textContent = "正在整理图片和房源信息...";

  try {
    const formData = new FormData(propertyForm);
    const name = String(formData.get("name") || "").trim();
    if (!name) {
      formMessage.textContent = "先写一下房源名字。";
      submitButton.disabled = false;
      return;
    }

    const photos = await photosFromInput(document.querySelector("#newPhotos"));
    const newProperty = normalizeProperty({
      id: createCustomId(name),
      custom: true,
      name,
      status: "待看",
      rent: formData.get("rent"),
      layout: formData.get("layout"),
      location: formData.get("location"),
      commute: formData.get("commute"),
      tags: splitItems(formData.get("tags")),
      photos,
      note: formData.get("note"),
      pros: splitItems(formData.get("pros")),
      cons: splitItems(formData.get("cons")),
      questions: splitItems(formData.get("questions")),
      visit: "待看。新添加的房源，可以看完后把它移到已看、重点候选或已淘汰。"
    });

    properties.push(newProperty);
    activeStatus = "待看";
    activeId = newProperty.id;
    homeView.classList.add("hidden");
    categoryView.classList.remove("hidden");

    const saved = persistState();
    renderOverview();
    renderCategory();

    if (!saved) {
      properties.pop();
      activeId = categoryItems()[0]?.id || "";
      renderOverview();
      renderCategory();
      formMessage.textContent = "没有保存成功，通常是图片太大。可以少选几张图片，或先不放图片。";
      submitButton.disabled = false;
      return;
    }

    closePropertyModal();
  } catch {
    formMessage.textContent = "刚才没有添加成功，可以少选几张图片再试一次。";
  } finally {
    submitButton.disabled = false;
  }
}

document.querySelectorAll(".home-card").forEach((card) => {
  card.addEventListener("click", () => openCategory(card.dataset.status));
});

document.querySelector("#backButton").addEventListener("click", backHome);

propertyList.addEventListener("click", (event) => {
  const card = event.target.closest(".property-card");
  if (!card) return;
  activeId = card.dataset.id;
  renderCategory();
});

document.querySelector("#saveButton").addEventListener("click", saveCurrentProperty);
document.querySelector("#seenButton").addEventListener("click", markCurrentAsSeen);
document.querySelectorAll(".move-button").forEach((button) => {
  button.addEventListener("click", () => moveCurrentProperty(button.dataset.moveStatus));
});
document.querySelector("#addPropertyButton").addEventListener("click", openPropertyModal);
document.querySelector("#formClose").addEventListener("click", closePropertyModal);
document.querySelector("#formCancel").addEventListener("click", closePropertyModal);
propertyForm.addEventListener("submit", addProperty);

document.querySelector("#detailPhotos").addEventListener("click", (event) => {
  const button = event.target.closest(".photo-button");
  if (!button) return;
  openImageModal(button.dataset.src, button.dataset.caption);
});

document.querySelector("#modalClose").addEventListener("click", closeImageModal);
imageModal.addEventListener("click", (event) => {
  if (event.target === imageModal) closeImageModal();
});

propertyModal.addEventListener("click", (event) => {
  if (event.target === propertyModal) closePropertyModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeImageModal();
    closePropertyModal();
  }
});

renderOverview();
