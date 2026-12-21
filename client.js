/**
 * Browser half: the Aliyun Model Router provider card for Settings → Models.
 *
 * Built by build.mjs from src/client/router.tsx. The model list, API key
 * field, fold, footer and CSS module are copied from DSH’s own Models page;
 * only the API protocol/URL and OSS fields are specific to this provider.
 */
window.__ModuleLoader__.load({
  id: '@local/llm-aliyun-model-router',
  factory(require) {
    var module = { exports: {} };
    (function (module, exports) {
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all2) => {
  for (var name in all2)
    __defProp(target, name, { get: all2[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client/router.tsx
var router_exports = {};
__export(router_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(router_exports);
var import_react11 = require("react");
var import_client9 = require("@deepseek-ai/dsh-client-ui-primitives/client");

// src/client/native/ApiKeyInput.tsx
var import_react = require("react");
var import_client = require("@deepseek-ai/dsh-client-ui-primitives/client");

// src/client/native/ModelsSection.module.css
var ModelsSection_default = {
  section: "ModelsSection_section",
  title: "ModelsSection_title",
  intro: "ModelsSection_intro",
  notice: "ModelsSection_notice",
  savedNotice: "ModelsSection_savedNotice",
  rows: "ModelsSection_rows",
  rowCard: "ModelsSection_rowCard",
  rowCardOpen: "ModelsSection_rowCardOpen",
  rowHead: "ModelsSection_rowHead",
  rowIdentity: "ModelsSection_rowIdentity",
  rowName: "ModelsSection_rowName",
  rowTag: "ModelsSection_rowTag",
  credentialDot: "ModelsSection_credentialDot",
  credentialDotConfigured: "ModelsSection_credentialDotConfigured",
  credentialDotMissing: "ModelsSection_credentialDotMissing",
  credentialMissing: "ModelsSection_credentialMissing",
  accountStatus: "ModelsSection_accountStatus",
  rowActions: "ModelsSection_rowActions",
  primaryButton: "ModelsSection_primaryButton",
  secondaryButton: "ModelsSection_secondaryButton",
  addButton: "ModelsSection_addButton",
  dangerButton: "ModelsSection_dangerButton",
  textAction: "ModelsSection_textAction",
  addModelButton: "ModelsSection_addModelButton",
  iconButton: "ModelsSection_iconButton",
  foldToggle: "ModelsSection_foldToggle",
  customizedSummary: "ModelsSection_customizedSummary",
  editor: "ModelsSection_editor",
  fieldPair: "ModelsSection_fieldPair",
  input: "ModelsSection_input",
  editorHeader: "ModelsSection_editorHeader",
  editorTitle: "ModelsSection_editorTitle",
  editorRoute: "ModelsSection_editorRoute",
  field: "ModelsSection_field",
  fieldLabel: "ModelsSection_fieldLabel",
  helpButton: "ModelsSection_helpButton",
  advancedHint: "ModelsSection_advancedHint",
  editorFooter: "ModelsSection_editorFooter",
  editorNotes: "ModelsSection_editorNotes",
  editorActions: "ModelsSection_editorActions",
  addBlock: "ModelsSection_addBlock",
  editorFooterSticky: "ModelsSection_editorFooterSticky",
  addActions: "ModelsSection_addActions",
  addModes: "ModelsSection_addModes",
  addPanel: "ModelsSection_addPanel",
  addCard: "ModelsSection_addCard",
  setupCard: "ModelsSection_setupCard",
  fold: "ModelsSection_fold",
  foldHead: "ModelsSection_foldHead",
  foldTitle: "ModelsSection_foldTitle",
  foldMeta: "ModelsSection_foldMeta",
  foldActions: "ModelsSection_foldActions",
  foldBody: "ModelsSection_foldBody",
  retryFold: "ModelsSection_retryFold",
  modelEmpty: "ModelsSection_modelEmpty",
  modelList: "ModelsSection_modelList",
  modelEntry: "ModelsSection_modelEntry",
  "model-row": "ModelsSection_model-row",
  modelRow: "ModelsSection_modelRow",
  modelGrip: "ModelsSection_modelGrip",
  modelDragPreview: "ModelsSection_modelDragPreview",
  modelSummary: "ModelsSection_modelSummary",
  modelSummaryId: "ModelsSection_modelSummaryId",
  modelSummaryName: "ModelsSection_modelSummaryName",
  modelNameLabel: "ModelsSection_modelNameLabel",
  modelName: "ModelsSection_modelName",
  modelAdvanced: "ModelsSection_modelAdvanced",
  iconButtonDanger: "ModelsSection_iconButtonDanger",
  retryBody: "ModelsSection_retryBody",
  retryCodeChoices: "ModelsSection_retryCodeChoices",
  retryCodeAdd: "ModelsSection_retryCodeAdd",
  retryCount: "ModelsSection_retryCount",
  retryBackoff: "ModelsSection_retryBackoff",
  modelField: "ModelsSection_modelField",
  modelInputTypes: "ModelsSection_modelInputTypes",
  modelInputChoices: "ModelsSection_modelInputChoices",
  modelFieldLabel: "ModelsSection_modelFieldLabel",
  modelReasoning: "ModelsSection_modelReasoning",
  modelReasoningLabel: "ModelsSection_modelReasoningLabel",
  modelReasoningHead: "ModelsSection_modelReasoningHead",
  modelReasoningRow: "ModelsSection_modelReasoningRow",
  selectInput: "ModelsSection_selectInput",
  modelReasoningValueInput: "ModelsSection_modelReasoningValueInput",
  keyInput: "ModelsSection_keyInput",
  keyDisplay: "ModelsSection_keyDisplay",
  keyDisplayValue: "ModelsSection_keyDisplayValue",
  keyInputFilled: "ModelsSection_keyInputFilled",
  keyToggle: "ModelsSection_keyToggle",
  error: "ModelsSection_error",
  failure: "ModelsSection_failure",
  guideNote: "ModelsSection_guideNote",
  guideLink: "ModelsSection_guideLink",
  deleteDialog: "ModelsSection_deleteDialog",
  deleteConfirm: "ModelsSection_deleteConfirm",
  hiddenLabel: "ModelsSection_hiddenLabel",
  switchThumb: "ModelsSection_switchThumb",
  fetchDialog: "ModelsSection_fetchDialog",
  candidateToolbar: "ModelsSection_candidateToolbar",
  candidateSearch: "ModelsSection_candidateSearch",
  candidateList: "ModelsSection_candidateList",
  candidate: "ModelsSection_candidate",
  candidateLabel: "ModelsSection_candidateLabel",
  candidateId: "ModelsSection_candidateId",
  candidateEmpty: "ModelsSection_candidateEmpty",
  sectionHeader: "ModelsSection_sectionHeader"
};

// src/client/native/ApiKeyInput.tsx
var import_jsx_runtime = require("react/jsx-runtime");
var EYE_CONTOUR = "M1.5 8C2.9 5.25 5.25 3.5 8 3.5C10.75 3.5 13.1 5.25 14.5 8C13.1 10.75 10.75 12.5 8 12.5C5.25 12.5 2.9 10.75 1.5 8Z";
var EYE_PATH = `${EYE_CONTOUR}M10 8C10 9.1 9.1 10 8 10C6.9 10 6 9.1 6 8C6 6.9 6.9 6 8 6C9.1 6 10 6.9 10 8Z`;
var EYE_OFF_PATH = `${EYE_CONTOUR}M2.5 2.5L13.5 13.5`;
var MASK = "\u2022";
var SAVED_KEY_MASK = MASK.repeat(8);
function ApiKeyInput({ value, saved, invalid = false, t, ...props }) {
  const [mode, setMode] = (0, import_react.useState)("readOnly");
  const [revealedValue, setRevealedValue] = (0, import_react.useState)();
  if (saved !== void 0 && mode !== "editing") {
    const { clear } = saved;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: ModelsSection_default["keyDisplay"], children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: ModelsSection_default["keyDisplayValue"], children: value === "" ? saved.masked ?? SAVED_KEY_MASK : MASK.repeat(Array.from(value.trim()).length) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_client.Tooltip, { label: t("keyReplace"), side: "top", portal: true, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          type: "button",
          className: ModelsSection_default["iconButton"],
          "aria-label": t("keyReplace"),
          autoFocus: mode === "returned",
          disabled: props.disabled,
          onClick: () => {
            setMode("editing");
          },
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_client.IconEditOutlineRegular, { size: 14 })
        }
      ) }),
      clear === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_client.Tooltip, { label: t("keyClear"), side: "top", portal: true, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          type: "button",
          className: `${ModelsSection_default["iconButton"]} ${ModelsSection_default["iconButtonDanger"]}`,
          "aria-label": t("keyClear"),
          disabled: props.disabled,
          onClick: () => {
            setMode("editing");
            clear();
          },
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_client.IconTrashOutlineRegular, { size: 14 })
        }
      ) })
    ] });
  }
  const canReveal = value.length > 0 && props.disabled !== true;
  const revealed = canReveal && revealedValue === value;
  const settles = saved !== void 0 && !invalid;
  const leave = (next) => {
    setRevealedValue(void 0);
    setMode(next);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "div",
    {
      className: ModelsSection_default["keyInput"],
      onBlur: (event) => {
        if (!settles || event.currentTarget.contains(event.relatedTarget) || !document.hasFocus()) return;
        leave("readOnly");
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "input",
          {
            ...props,
            className: `${ModelsSection_default["input"]} ${canReveal ? ModelsSection_default["keyInputFilled"] : ""}`,
            type: revealed ? "text" : "password",
            autoComplete: "new-password",
            value,
            placeholder: saved === void 0 ? props.placeholder : t("keyReplacementPlaceholder"),
            "aria-invalid": invalid,
            autoFocus: mode === "editing" || props.autoFocus === true,
            onKeyDown: (event) => {
              if (event.key !== "Enter" || event.nativeEvent.isComposing || !settles) return;
              event.preventDefault();
              leave("returned");
            },
            onChange: (event) => {
              setRevealedValue(void 0);
              props.onChange?.(event);
            }
          }
        ),
        !canReveal ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            type: "button",
            className: ModelsSection_default["keyToggle"],
            "aria-label": t(revealed ? "keyHide" : "keyReveal"),
            "aria-pressed": revealed,
            onMouseDown: (event) => {
              event.preventDefault();
            },
            onClick: () => {
              setRevealedValue(revealed ? void 0 : value);
            },
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: "16", height: "16", viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.3, strokeLinecap: "round", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: revealed ? EYE_OFF_PATH : EYE_PATH }) })
          }
        )
      ]
    }
  );
}

// src/client/native/EditorFooter.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
function EditorFooter(props) {
  const { t } = props;
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: `${ModelsSection_default["editorFooter"]} ${props.sticky === true ? ModelsSection_default["editorFooterSticky"] : ""}`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: ModelsSection_default["editorNotes"], children: props.children }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: ModelsSection_default["editorActions"], children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        "button",
        {
          type: "button",
          className: ModelsSection_default["secondaryButton"],
          disabled: props.busy,
          onClick: props.onCancel,
          children: t(props.cancelLabelKey ?? "cancel")
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        "button",
        {
          type: "button",
          className: ModelsSection_default["primaryButton"],
          disabled: props.submitDisabled,
          onClick: props.onSubmit,
          children: props.busy ? t(props.submitBusyLabelKey) : t(props.submitLabelKey)
        }
      )
    ] })
  ] });
}

// src/client/native/FoldSection.tsx
var import_react2 = require("react");
var import_client2 = require("@deepseek-ai/dsh-client-ui-primitives/client");
var import_jsx_runtime3 = require("react/jsx-runtime");
function FoldSection(props) {
  const body = (0, import_react2.useId)();
  const shown = props.collapsible === false || props.open;
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("section", { className: ModelsSection_default["fold"], "aria-label": props.title, children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: ModelsSection_default["foldHead"], children: [
      props.collapsible === false ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: ModelsSection_default["foldTitle"], children: props.title }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
        "button",
        {
          type: "button",
          className: ModelsSection_default["foldToggle"],
          "aria-expanded": props.open,
          "aria-controls": body,
          onClick: () => {
            props.onToggle(!props.open);
          },
          children: [
            props.title,
            props.open ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_client2.IconChevronDownOutlineRegular, {}) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_client2.IconChevronRightOutlineRegular, {})
          ]
        }
      ),
      props.status,
      props.actions === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: ModelsSection_default["foldActions"], children: props.actions })
    ] }),
    props.notice,
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { id: body, className: ModelsSection_default["foldBody"], hidden: !shown, children: props.children })
  ] });
}

// src/model-name.js
var BRAND_SPELLINGS = Object.freeze([
  ["deepseek", "DeepSeek"],
  ["minimax", "MiniMax"],
  ["chatgpt", "ChatGPT"],
  ["moonshot", "Moonshot"],
  ["mistral", "Mistral"],
  ["hunyuan", "Hunyuan"],
  ["openai", "OpenAI"],
  ["gemini", "Gemini"],
  ["claude", "Claude"],
  ["doubao", "Doubao"],
  ["llama", "Llama"],
  ["qwen", "Qwen"],
  ["kimi", "Kimi"],
  ["grok", "Grok"],
  ["ernie", "ERNIE"],
  ["gpt", "GPT"],
  ["glm", "GLM"]
].sort(([a], [b]) => b.length - a.length));
function spellWord(word) {
  const lower = word.toLowerCase();
  for (const [brand, spelled] of BRAND_SPELLINGS) {
    if (lower.startsWith(brand)) return spelled + word.slice(brand.length);
  }
  return word.charAt(0).toUpperCase() + word.slice(1);
}
function modelDisplayName(id) {
  if (typeof id !== "string") return "";
  const raw = id.trim().replace(/\/+$/, "");
  if (raw.length === 0) return "";
  const unversioned = raw.replace(/\/[vV]\d+(?:\.\d+)*$/, "");
  const slash = unversioned.lastIndexOf("/");
  const base = slash >= 0 ? unversioned.slice(slash + 1) : unversioned;
  if (base.length === 0) return "";
  return base.split("-").filter((part) => part.length > 0).map(spellWord).join(" ");
}
function displayNameOfModel(id, name) {
  const rawId = typeof id === "string" ? id.trim() : "";
  if (typeof name === "string") {
    const explicit = name.trim();
    if (explicit.length > 0 && explicit !== rawId) return name;
  }
  return modelDisplayName(id);
}

// src/client/native/ModelListEditor.tsx
var import_react8 = require("react");
var import_client7 = require("@deepseek-ai/dsh-client-ui-primitives/client");

// src/client/vendor-fuzzysort/fuzzysort.js
function single(search, target) {
  if (!search || !target) return null;
  let query = getQuery(search);
  if (!isPrepared(target)) target = getPrepared(target);
  if ((query.bitflags & target._bitflags) !== query.bitflags) return null;
  let result = !query.hasSpace && query.lowerCodes.length === 2 ? algorithm2(query, target) : algorithm(query, target);
  return result && materialize(result);
}
function go(search, targets, options) {
  if (targets instanceof SnapshotTargets) return goSnapshot(search, targets, options);
  let key = options?.key;
  let keys = !key && options?.keys;
  let firstTarget = targets[0];
  if (!key && !keys && typeof firstTarget === "object" && firstTarget !== null && !isPrepared(firstTarget)) {
    throw new Error("fuzzysort: key or keys is required when searching object targets");
  }
  if (!search) return all(targets, options);
  let query = getQuery(search);
  if (keys) return goKeys(query, targets, options);
  let searchBitflags = query.bitflags;
  let twoChar = !query.hasSpace && query.lowerCodes.length === 2;
  let threshold = denormalizeScore(options?.threshold ?? 0.5);
  let limit = getLimit(options);
  let scoreFn = options?.scoreFn;
  let resultCount = 0;
  let limited = 0;
  let getter = key && makeGetter(key);
  for (let i = 0; i < targets.length; i++) {
    let obj = targets[i];
    let target = key ? getter === null ? obj[key] : getter(obj) : obj;
    if (!target) continue;
    if (!isPrepared(target)) target = getPrepared(target);
    if ((searchBitflags & target._bitflags) !== searchBitflags) continue;
    let result = twoChar ? algorithm2(query, target) : algorithm(query, target);
    if (result === null) continue;
    let resultScore = result._score;
    if (scoreFn) {
      result = materialize(result, key ? obj : void 0);
      resultScore = scoreFn(result);
      if (!resultScore) continue;
      result._score = resultScore = denormalizeScore(resultScore);
    }
    if (resultScore < threshold) continue;
    let room = resultCount < limit;
    if (room) resultCount++;
    else {
      limited++;
      if (resultScore <= heap.peek()._score) continue;
    }
    if (!scoreFn) result = materialize(result, key ? obj : void 0);
    room ? heap.add(result) : heap.replaceTop(result);
  }
  return finishResults(resultCount, limited);
}
function highlight(result, open = "<b>", close = "</b>", threshold = 0.5) {
  let callback = typeof open === "function" ? open : null;
  let target = result.target;
  if (result._bestKeyScore !== void 0 && normalizeScore(result._score) < normalizeScore(result._bestKeyScore) * threshold) return callback ? [target] : target;
  let raw = result._indexes;
  let indexes = raw === void 0 ? result.indexes : raw.slice(0, raw.len ?? raw.length).sort((a, b) => a - b);
  if (!indexes.length) return callback ? [target] : target;
  let output = callback ? [] : "";
  let lastIndex = 0;
  let matchI = 0;
  for (let i = 0; i < indexes.length; ) {
    let start = indexes[i++];
    let end = start + 1;
    while (indexes[i] === end) {
      i++;
      end++;
    }
    let before = target.slice(lastIndex, start);
    let match = target.slice(start, end);
    if (callback) output.push(before, callback(match, matchI++));
    else output += before + open + match + close;
    lastIndex = end;
  }
  if (callback) output.push(target.slice(lastIndex));
  else output += target.slice(lastIndex);
  return output;
}
function score(result) {
  let value = result.score;
  return value === void 0 ? normalizeScore(result._score) : value;
}
function remap(mappings) {
  for (let char in mappings) {
    remappings[char] = mappings[char];
    if (char.charCodeAt(0) < 128) customAsciiRemappings = true;
  }
  cleanup();
}
function prepare(target) {
  return prepTarget(target);
}
function snapshot(targets, options) {
  return new SnapshotTargets(targets, options);
}
function cleanup() {
  targetCache.clear();
  searchCache.clear();
  heap.clear();
  simpleMatch = [];
  strictMatch = [];
  seen = [];
  seenAt = [];
  changes = [];
  partials = [];
  spaceScores = [];
  partIndexes = [];
  winnerIndexes = [];
  winnerScores = [];
  winnerKeys = [];
  keyTargets = [];
  keyResults = [];
  candidateBitOffsets = [];
  seenGeneration = 0;
}
function goSnapshotValues(search, snapshot2, options, singleChar) {
  let targets = snapshot2._targets;
  let objects = snapshot2._objects;
  let threshold = denormalizeScore(options?.threshold ?? 0.5);
  let limit = getLimit(options);
  let scoreFn = options?.scoreFn;
  let searchLen = search.lowerCodes.length;
  let shortSearch = !search.hasSpace && searchLen <= 3;
  let twoChar = !search.hasSpace && searchLen === 2;
  let rows = snapshot2._candidateRows;
  let rowsLength = snapshot2._candidateLength;
  let matchedRows = snapshot2._rows;
  let matchedCount = 0;
  let resultCount = 0;
  let limited = 0;
  for (let n = 0; n < rowsLength; n++) {
    let i = rows === null ? n : rows[n];
    let target = targets[i];
    if (target === noTarget || (search.bitflags & target._bitflags) !== search.bitflags) continue;
    let targetShort = shortSearch && target.target.length < 65535;
    let cutoff = !scoreFn && threshold === -INF && resultCount >= limit ? heap.peek()._score : -INF;
    let result;
    if (singleChar && targetShort) result = algorithm1(search, target, snapshot2._first, i);
    else if (twoChar && targetShort) {
      let start = snapshot2._offsets[i];
      let end = snapshot2._offsets[i + 1];
      result = algorithm2(search, target, snapshot2._beginnings, start, end, cutoff);
    } else if (twoChar) result = algorithm2(search, target, null, 0, 0, cutoff);
    else if (targetShort) {
      let start = snapshot2._offsets[i];
      let end = snapshot2._offsets[i + 1];
      result = algorithm(search, target, false, false, false, true, snapshot2._beginnings, start, end, cutoff);
    } else result = algorithm(search, target, false, false, false, true, null, 0, 0, cutoff);
    if (result === null) continue;
    matchedRows[matchedCount++] = i;
    if (result === prunedMatch) {
      limited++;
      continue;
    }
    let resultScore = result._score;
    if (scoreFn) {
      result = materialize(result, objects?.[i]);
      resultScore = scoreFn(result);
      if (!resultScore) continue;
      result._score = resultScore = denormalizeScore(resultScore);
    }
    if (resultScore < threshold) continue;
    let room = resultCount < limit;
    if (room) resultCount++;
    else {
      limited++;
      if (resultScore <= heap.peek()._score) continue;
    }
    if (objects && !scoreFn) result = materialize(result, objects[i]);
    room ? heap.add(result) : heap.replaceTop(result);
  }
  snapshot2._matchedRowsLen = matchedCount;
  return finishResults(resultCount, limited, !objects && !scoreFn && materialize);
}
function goSnapshot(search, snapshot2, options) {
  if (options?.key || options?.keys) throw new Error("fuzzysort: key/keys must be provided to snapshot(), not go()");
  snapshot2._finish();
  if (!search) return allSnapshot(snapshot2, options);
  let query = getQuery(search);
  let backtrack = snapshot2._backtrack(query, options);
  if (backtrack) return backtrack;
  snapshot2._beginSearch(query);
  try {
    let results;
    if (snapshot2._mode < 2) {
      let searchLen = query.lowerCodes.length;
      let code = query.lowerCodes[0];
      let singleChar = searchLen === 1 && code >= 97 && code <= 122;
      results = goSnapshotValues(query, snapshot2, options, singleChar);
    } else results = goKeys(query, snapshot2._objects, options, snapshot2);
    snapshot2._endSearch(query);
    snapshot2._remember(query, results, options);
    return results;
  } catch (error) {
    snapshot2._resetSearch();
    throw error;
  }
}
function goKeys(query, objects, options, snapshot2) {
  let indexed = snapshot2 !== void 0;
  let keys = indexed ? null : options.keys;
  let getters = indexed ? null : keys.map(makeGetter);
  let targets = indexed ? snapshot2._targets : null;
  let keysLength = indexed ? snapshot2._keysLength : keys.length;
  let searchBitflags = query.bitflags;
  let hasSpace = query.hasSpace;
  let spaceCount = query.parts.length;
  let threshold = denormalizeScore(options?.threshold ?? 0.5);
  let limit = getLimit(options);
  let searchLen = query.lowerCodes.length;
  let short = indexed && !hasSpace && searchLen <= 3;
  let twoChar = !hasSpace && searchLen === 2;
  let code = query.lowerCodes[0];
  let singleChar = short && searchLen === 1 && code >= 97 && code <= 122;
  let scoreFn = options?.scoreFn;
  let deferMaterialization = indexed && !scoreFn && (limit !== INF || threshold > -INF);
  let rows = indexed ? snapshot2._candidateRows : null;
  let rowsLength = indexed ? snapshot2._candidateLength : objects.length;
  let matchedRows = indexed ? snapshot2._rows : null;
  let matchedCount = 0;
  let resultCount = 0;
  let limited = 0;
  outer: for (let n = 0; n < rowsLength; n++) {
    let i = rows === null ? n : rows[n];
    let row = i * keysLength;
    if (indexed) {
      if ((searchBitflags & snapshot2._bitflags[i]) !== searchBitflags) continue;
    } else {
      let obj = objects[i];
      let keysBitflags = 0;
      for (let k = 0; k < keysLength; k++) {
        let target = getters[k] === null ? obj[keys[k]] : getters[k](obj);
        if (!target) target = noTarget;
        else if (!isPrepared(target)) target = getPrepared(target);
        keyTargets[k] = target;
        keysBitflags |= target._bitflags;
      }
      if ((searchBitflags & keysBitflags) !== searchBitflags) continue;
    }
    if (hasSpace) for (let s = 0; s < spaceCount; s++) {
      spaceScores[s] = winnerScores[s] = -INF;
      winnerKeys[s] = -1;
    }
    for (let k = 0; k < keysLength; k++) {
      let target = indexed ? targets[row + k] : keyTargets[k];
      if (target === noTarget) {
        keyResults[k] = noTarget;
        continue;
      }
      if (hasSpace && indexed) {
        let possible = false;
        for (let s = 0; s < spaceCount; s++) {
          let partBitflags = query.parts[s].bitflags;
          if ((partBitflags & target._bitflags) === partBitflags) {
            possible = true;
            break;
          }
        }
        if (!possible) {
          keyResults[k] = noTarget;
          continue;
        }
      } else if (!hasSpace && (searchBitflags & target._bitflags) !== searchBitflags) {
        keyResults[k] = noTarget;
        continue;
      }
      let match;
      if (indexed) {
        let valueRow = row + k;
        let targetShort = short && target.target.length < 65535;
        if (singleChar && targetShort) match = algorithm1(query, target, snapshot2._first, valueRow);
        else if (twoChar && targetShort) {
          let start = snapshot2._offsets[valueRow];
          let end = snapshot2._offsets[valueRow + 1];
          match = algorithm2(query, target, snapshot2._beginnings, start, end);
        } else if (twoChar) match = algorithm2(query, target);
        else if (targetShort) {
          let start = snapshot2._offsets[valueRow];
          let end = snapshot2._offsets[valueRow + 1];
          match = algorithm(query, target, false, false, false, true, snapshot2._beginnings, start, end);
        } else match = algorithm(query, target, false, hasSpace);
      } else match = twoChar ? algorithm2(query, target) : algorithm(query, target, false, hasSpace);
      if (match === null) {
        keyResults[k] = noTarget;
        continue;
      }
      keyResults[k] = deferMaterialization ? match : materialize(match);
      if (hasSpace) {
        mergePartScores(spaceCount);
        for (let s = 0; s < spaceCount; s++) {
          let partScore = partials[s];
          if (partScore <= winnerScores[s]) continue;
          winnerScores[s] = partScore;
          winnerKeys[s] = k;
          let source = partIndexes[s];
          let winner = winnerIndexes[s] ||= [];
          winner.length = source.length;
          for (let j = 0; j < source.length; j++) winner[j] = source[j];
        }
      }
    }
    if (hasSpace) {
      for (let s = 0; s < spaceCount; s++) if (winnerKeys[s] !== -1) {
        appendIndexes(keyResults[winnerKeys[s]]._indexes, winnerIndexes[s]);
      }
    }
    let resultScore;
    if (hasSpace) {
      resultScore = 0;
      for (let s = 0; s < spaceCount; s++) {
        let partScore = spaceScores[s];
        if (partScore === -INF) continue outer;
        resultScore += partScore;
      }
    } else {
      resultScore = mergeScores(keyResults, keysLength);
      if (resultScore === -INF) continue;
    }
    if (indexed) matchedRows[matchedCount++] = i;
    let result = deferMaterialization ? null : captureKeysResult(keyResults, keysLength, objects[i], resultScore, hasSpace);
    if (scoreFn) {
      resultScore = scoreFn(result);
      if (!resultScore) continue;
      result._score = resultScore = denormalizeScore(resultScore);
    }
    if (resultScore < threshold) continue;
    let room = resultCount < limit;
    if (room) resultCount++;
    else {
      limited++;
      if (resultScore <= heap.peek()._score) continue;
    }
    if (result === null) result = captureKeysResult(keyResults, keysLength, objects[i], resultScore, hasSpace);
    room ? heap.add(result) : heap.replaceTop(result);
  }
  if (indexed) snapshot2._matchedRowsLen = matchedCount;
  return finishResults(resultCount, limited, deferMaterialization && materializeKeys);
}
function allSnapshot(snapshot2, options) {
  let results = [];
  let targets = snapshot2._targets;
  let objects = snapshot2._objects;
  let keysLength = snapshot2._keysLength;
  let total = keysLength === void 0 ? targets.length : objects.length;
  results.total = total;
  let limit = getLimit(options);
  for (let i = 0, length = Math.min(total, limit); i < length; i++) {
    if (keysLength === void 0) {
      results.push(newResult(targets[i].target, -INF, objects?.[i]));
      continue;
    }
    let row = i * keysLength;
    for (let k = 0; k < keysLength; k++) {
      let target = targets[row + k];
      keyResults[k] = target === noTarget ? noTarget : newResult(target.target, -INF);
    }
    results.push(captureKeysResult(keyResults, keysLength, objects[i], -INF));
  }
  return results;
}
function all(targets, options) {
  let results = [];
  results.total = targets.length;
  let limit = getLimit(options);
  let key = options?.key;
  let keys = !key && options?.keys;
  if (keys) {
    let getters = keys.map(makeGetter);
    for (let obj of targets) {
      for (let k = keys.length - 1; k >= 0; k--) {
        let target = getters[k] === null ? obj[keys[k]] : getters[k](obj);
        if (!target) keyResults[k] = noTarget;
        else {
          if (!isPrepared(target)) target = getPrepared(target);
          target._score = -INF;
          target._indexes.len = 0;
          keyResults[k] = target;
        }
      }
      results.push(captureKeysResult(keyResults, keys.length, obj, -INF));
      if (results.length >= limit) break;
    }
    return results;
  }
  let getter = key && makeGetter(key);
  for (let obj of targets) {
    let target = key ? getter === null ? obj[key] : getter(obj) : obj;
    if (target == null) continue;
    if (!isPrepared(target)) target = getPrepared(target);
    if (key) target = newResult(target.target, -INF, obj);
    else {
      target._score = -INF;
      target._indexes.len = 0;
    }
    results.push(target);
    if (results.length >= limit) break;
  }
  return results;
}
function finishResults(length, limited, transform) {
  if (!length) return noResults;
  let results = new Array(length);
  for (let i = length - 1; i >= 0; i--) {
    let result = heap.poll();
    if (transform) result = transform(result);
    if (result instanceof KeysResult && !result._partWinners) markBestKeyScore(result);
    results[i] = result;
  }
  results.total = length + limited;
  return results;
}
function materializeKeys(result) {
  for (let k = 0; k < result.length; k++) if (result[k] !== noTarget) result[k] = materialize(result[k]);
  return result;
}
function algorithm1(search, target, firstTable, row) {
  let matchI = target._targetLower.indexOf(search._lower);
  if (matchI === -1) return null;
  let beginning = firstTable[row * 26 + search.lowerCodes[0] - 97];
  let strict = beginning !== 0;
  if (strict) matchI = beginning - 1;
  let score2 = matchI === 0 ? 0 : -matchI * matchI * 0.2;
  if (!strict) score2 *= 1e3;
  else if (target._beginningsLen > 24) score2 *= (target._beginningsLen - 24) * 10;
  target._score = score2 - target._targetLowerCodes.length + 1;
  target._indexes[0] = matchI;
  target._indexes.len = 1;
  return target;
}
function algorithm2(search, target, beginnings = null, start = 0, end = 0, cutoff = -INF) {
  let targetCodes = target._targetLowerCodes;
  let targetLen = targetCodes.length;
  let firstCode = search.lowerCodes[0];
  let secondCode = search.lowerCodes[1];
  let first = 0;
  while (targetCodes[first] !== firstCode) if (++first >= targetLen) return null;
  let second = first + 1;
  while (targetCodes[second] !== secondCode) if (++second >= targetLen) return null;
  if (cutoff !== -INF && scoreCeiling(2, targetLen) <= cutoff) return prunedMatch;
  if (beginnings === null) {
    beginnings = target._beginnings;
    if (beginnings === null) target._beginnings = beginnings = makeBeginnings(target);
    end = beginnings.length;
  }
  let substringI = target._targetLower.indexOf(search._lower, first);
  let substring = substringI !== -1;
  let low = lowerBound(beginnings, start, end, substringI);
  let substringStart = substring && low < end && beginnings[low] === substringI;
  let strict = substringStart && substringI === first;
  if (!strict) {
    let firstBeginning = start;
    while (firstBeginning < end && beginnings[firstBeginning] < first) firstBeginning++;
    for (let backtracks = 0; firstBeginning < end; ) {
      let strictFirst = beginnings[firstBeginning];
      if (targetCodes[strictFirst] !== firstCode) {
        firstBeginning++;
        continue;
      }
      let consecutive = strictFirst + 1;
      if (targetCodes[consecutive] === secondCode) {
        first = strictFirst;
        second = consecutive;
        strict = true;
        break;
      }
      let secondBeginning = firstBeginning + 1;
      while (secondBeginning < end && beginnings[secondBeginning] <= consecutive) secondBeginning++;
      while (secondBeginning < end && targetCodes[beginnings[secondBeginning]] !== secondCode) secondBeginning++;
      if (secondBeginning < end) {
        first = strictFirst;
        second = beginnings[secondBeginning];
        strict = true;
        break;
      }
      if (++backtracks > 200) break;
      firstBeginning++;
    }
  }
  if (substring && !substringStart) {
    while (low < end && beginnings[low] <= substringI) low++;
    for (; low < end; low++) {
      let index = beginnings[low];
      if (targetCodes[index] === firstCode && targetCodes[index + 1] === secondCode) {
        substringI = index;
        substringStart = true;
        break;
      }
    }
  }
  if (substring && (!strict || substringStart)) {
    first = substringI;
    second = substringI + 1;
  }
  let resultScore = second - first === 1 ? 0 : first - second * 2 - 11;
  if (first) resultScore -= first * first * 0.2;
  if (!strict) resultScore *= 1e3;
  else if (end - start > 24) resultScore *= (end - start - 24) * 10;
  let lengthPenalty = (targetLen - 2) / 2;
  resultScore -= lengthPenalty;
  if (substring) resultScore /= 5;
  if (substringStart) resultScore /= 5;
  resultScore -= lengthPenalty;
  let substringEnd = substring && second === first + 1 && (second + 1 === targetLen || isBeginning(beginnings, start, end, second + 1));
  target._score = substringEnd ? resultScore + Math.min(4, -resultScore / 2) : resultScore;
  target._indexes[0] = first;
  target._indexes[1] = second;
  target._indexes.len = 2;
  return target;
}
function algorithm(search, target, spaces = false, partial = false, changed = false, singleMatch = true, beginnings = null, start = 0, end = 0, cutoff = -INF) {
  if (!spaces && search.hasSpace) return algorithmSpaces(search, target, partial);
  let searchCodes = search.lowerCodes;
  let targetCodes = target._targetLowerCodes;
  let searchLen = searchCodes.length;
  let targetLen = targetCodes.length;
  let searchCode = searchCodes[0];
  let searchI = 0;
  let targetI = 0;
  for (; ; ) {
    if (searchCode === targetCodes[targetI]) {
      simpleMatch[searchI] = targetI;
      if (++searchI === searchLen) break;
      searchCode = searchCodes[searchI];
    }
    if (++targetI >= targetLen) return null;
  }
  if (cutoff !== -INF && searchLen > 1 && scoreCeiling(searchLen, targetLen) <= cutoff) return prunedMatch;
  if (searchLen === 1 && !changed && singleMatch) {
    let matchI;
    let strict2;
    if (target._singleMatchCode === searchCode) {
      matchI = target._singleMatchIndex;
      strict2 = target._singleMatchStrict;
    } else if (target._nextBeginningIndexes !== null) {
      let next2 = target._nextBeginningIndexes;
      targetI = simpleMatch[0] === 0 ? 0 : next2[simpleMatch[0] - 1];
      while (targetI < targetLen && searchCode !== targetCodes[targetI]) targetI = next2[targetI];
      strict2 = targetI < targetLen;
      matchI = strict2 ? targetI : simpleMatch[0];
    } else {
      prepareSingleMatch(target, searchCode, simpleMatch[0]);
      matchI = target._singleMatchIndex;
      strict2 = target._singleMatchStrict;
    }
    let resultScore = matchI === 0 ? 0 : -matchI * matchI * 0.2;
    if (!strict2) resultScore *= 1e3;
    else if (target._beginningsLen > 24) resultScore *= (target._beginningsLen - 24) * 10;
    target._score = resultScore - (targetLen - 1);
    target._indexes[0] = matchI;
    target._indexes.len = 1;
    return target;
  }
  searchI = 0;
  let strict = false;
  let strictLen = 0;
  let next = target._nextBeginningIndexes;
  if (beginnings === null && next === null) next = target._nextBeginningIndexes = makeNextBeginnings(target);
  let beginningLen = beginnings === null ? changed ? 0 : target._beginningsLen : end - start;
  if (!beginningLen) {
    beginningLen = 1;
    for (let i = next[0]; i < targetLen; i = next[i]) beginningLen++;
    if (!changed) target._beginningsLen = beginningLen;
  }
  let substringI = searchLen <= 1 ? -1 : target._targetLower.indexOf(search._lower, simpleMatch[0]);
  let isSubstring = substringI !== -1;
  let substringStart = isSubstring && (substringI === 0 || (beginnings ? isBeginning(beginnings, start, end, substringI) : next[substringI - 1] === substringI));
  if (substringStart && substringI === simpleMatch[0]) strict = true;
  else {
    targetI = simpleMatch[0] === 0 ? 0 : beginnings ? nextBeginning(beginnings, start, end, simpleMatch[0] - 1, targetLen) : next[simpleMatch[0] - 1];
    let backtracks = 0;
    if (targetI !== targetLen) for (; ; ) {
      if (targetI >= targetLen) {
        if (searchI <= 0 || ++backtracks > 200) break;
        searchI--;
        let previous = strictMatch[--strictLen];
        targetI = beginnings ? nextBeginning(beginnings, start, end, previous, targetLen) : next[previous];
      } else if (searchCodes[searchI] === targetCodes[targetI]) {
        strictMatch[strictLen++] = targetI;
        if (++searchI === searchLen) {
          strict = true;
          break;
        }
        targetI++;
      } else targetI = beginnings ? nextBeginning(beginnings, start, end, targetI, targetLen) : next[targetI];
    }
  }
  if (isSubstring && !substringStart) {
    if (beginnings) {
      for (let b = start; b < end; b++) {
        let i = beginnings[b];
        if (i <= substringI) continue;
        let s = 0;
        for (; s < searchLen && searchCodes[s] === targetCodes[i + s]; s++) ;
        if (s === searchLen) {
          substringI = i;
          substringStart = true;
          break;
        }
      }
    } else for (let i = 0; i < next.length; i = next[i]) {
      if (i <= substringI) continue;
      let s = 0;
      for (; s < searchLen && searchCodes[s] === targetCodes[i + s]; s++) ;
      if (s === searchLen) {
        substringI = i;
        substringStart = true;
        break;
      }
    }
  }
  let matches;
  if (!strict) {
    if (isSubstring) for (let i = 0; i < searchLen; i++) simpleMatch[i] = substringI + i;
    matches = simpleMatch;
  } else if (substringStart) {
    for (let i = 0; i < searchLen; i++) simpleMatch[i] = substringI + i;
    matches = simpleMatch;
  } else matches = strictMatch;
  let matchEnd = matches[searchLen - 1] + 1;
  let substringEnd = isSubstring && matchEnd - matches[0] === searchLen && (matchEnd === targetLen || (beginnings ? isBeginning(beginnings, start, end, matchEnd) : next[matchEnd - 1] === matchEnd));
  target._score = calculateScore(matches, searchLen, targetLen, strict, beginningLen, isSubstring, substringStart, substringEnd);
  for (let i = 0; i < searchLen; i++) target._indexes[i] = matches[i];
  target._indexes.len = searchLen;
  return target;
}
function mergePartScores(length) {
  for (let i = 0; i < length; i++) {
    let partial = partials[i];
    let best = spaceScores[i];
    if (partial > -1e3 && best > -INF) best = Math.max(best, (best + partial) / 4);
    spaceScores[i] = Math.max(best, partial);
  }
}
function appendIndexes(indexes, additions) {
  let length = indexes.len;
  outer: for (let i = 0; i < additions.length; i++) {
    let index = additions[i];
    for (let j = 0; j < length; j++) if (indexes[j] === index) continue outer;
    indexes[length++] = index;
  }
  indexes.len = length;
}
function mergeScores(results, length) {
  let total = -INF;
  for (let i = 0; i < length; i++) {
    let score2 = results[i]._score;
    if (score2 > -1e3 && total > -INF) total = Math.max(total, (total + score2) / 4);
    if (score2 > total) total = score2;
  }
  return total;
}
function calculateScore(matches, searchLen, targetLen, strict, beginningLen, substring, substringStart, substringEnd) {
  let score2 = 0;
  let groups = 0;
  for (let i = 1; i < searchLen; i++) if (matches[i] - matches[i - 1] !== 1) {
    score2 -= matches[i];
    groups++;
  }
  let unmatchedDistance = matches[searchLen - 1] - matches[0] - (searchLen - 1);
  score2 -= (12 + unmatchedDistance) * groups;
  if (matches[0] !== 0) score2 -= matches[0] * matches[0] * 0.2;
  if (!strict) score2 *= 1e3;
  else if (beginningLen > 24) score2 *= (beginningLen - 24) * 10;
  let lengthPenalty = (targetLen - searchLen) / 2;
  score2 -= lengthPenalty;
  let substringBonus = 1 + searchLen * searchLen;
  if (substring) score2 /= substringBonus;
  if (substringStart) score2 /= substringBonus;
  score2 -= lengthPenalty;
  return substringEnd ? score2 + Math.min(4, -score2 / 2) : score2;
}
function algorithmSpaces(search, target, partial) {
  let seenLen = 0;
  let generation = ++seenGeneration;
  let score2 = 0;
  let result = null;
  let previousFirst = 0;
  let searches = search.parts;
  let changesLen = 0;
  let matched = false;
  for (let i = 0; i < searches.length; i++) {
    partials[i] = -INF;
    if (partial) (partIndexes[i] ||= []).length = 0;
    result = algorithm(searches[i], target, false, false, changesLen !== 0, false);
    if (result === null) {
      if (partial) continue;
      resetBeginnings(target, changesLen);
      return null;
    }
    matched = true;
    if (i < searches.length - 1) {
      let indexes = result._indexes;
      let consecutive = true;
      for (let j = 0; j < indexes.len - 1; j++) if (indexes[j + 1] - indexes[j] !== 1) {
        consecutive = false;
        break;
      }
      if (consecutive) {
        let beginning = indexes[indexes.len - 1] + 1;
        let previous = target._nextBeginningIndexes[beginning - 1];
        for (let j = beginning - 1; j >= 0 && target._nextBeginningIndexes[j] === previous; j--) {
          target._nextBeginningIndexes[j] = beginning;
          changes[changesLen * 2] = j;
          changes[changesLen * 2 + 1] = previous;
          changesLen++;
        }
      }
    }
    if (partial) {
      let indexes = partIndexes[i];
      indexes.length = result._indexes.len;
      for (let j = 0; j < indexes.length; j++) indexes[j] = result._indexes[j];
    }
    let partScore = result._score / searches.length;
    score2 += partScore;
    partials[i] = partScore;
    if (result._indexes[0] < previousFirst) score2 -= (previousFirst - result._indexes[0]) * 2;
    previousFirst = result._indexes[0];
    if (!partial) for (let j = 0; j < result._indexes.len; j++) {
      let index = result._indexes[j];
      if (seenAt[index] === generation) continue;
      seenAt[index] = generation;
      seen[seenLen++] = index;
    }
  }
  if (partial && !matched) return null;
  resetBeginnings(target, changesLen);
  if (target._bitflags & SPACE_BIT) {
    let spacedResult = algorithm(search, target, true);
    if (spacedResult !== null && spacedResult._score > score2) {
      if (partial) {
        let searchFrom = 0;
        for (let i = 0; i < searches.length; i++) {
          partials[i] = spacedResult._score / searches.length;
          let part = searches[i]._lower;
          let searchI = search._lower.indexOf(part, searchFrom);
          let indexes = partIndexes[i];
          indexes.length = part.length;
          for (let j = 0; j < part.length; j++) indexes[j] = spacedResult._indexes[searchI + j];
          searchFrom = searchI + part.length;
        }
        if (spacedResult._score < GOOD_PART_SCORE) spacedResult._indexes.len = 0;
      }
      return spacedResult;
    }
  }
  if (partial) {
    result = target;
    let targetLower = target._targetLower;
    for (let i = 1; i < searches.length; i++) {
      let previous = partIndexes[i - 1];
      if (!previous.length || !partIndexes[i].length) continue;
      let previousEnd = previous[previous.length - 1] + 1;
      let at = previousEnd;
      let code;
      while ((code = targetLower.charCodeAt(at)) === 32 || code >= 9 && code <= 13) at++;
      let part = searches[i]._lower;
      if (!targetLower.startsWith(part, at)) continue;
      for (let j = previousEnd; j < at; j++) previous.push(j);
      let indexes = partIndexes[i];
      indexes.length = part.length;
      for (let j = 0; j < part.length; j++) indexes[j] = at + j;
    }
    result._indexes.len = 0;
    for (let i = 0; i < searches.length; i++) if (partials[i] * searches.length >= GOOD_PART_SCORE) {
      appendIndexes(result._indexes, partIndexes[i]);
    }
  } else {
    for (let i = 0; i < seenLen; i++) result._indexes[i] = seen[i];
    result._indexes.len = seenLen;
  }
  result._score = score2;
  return result;
}
function resetBeginnings(target, changesLen) {
  for (let i = changesLen - 1; i >= 0; i--) {
    target._nextBeginningIndexes[changes[i * 2]] = changes[i * 2 + 1];
  }
}
var SnapshotTargets = class {
  constructor(targets, options) {
    this._mode = options?.keys ? 2 : options?.key ? 1 : 0;
    this._keys = this._mode === 2 ? options.keys.slice() : [options?.key];
    this._input = targets.slice();
    this._index = 0;
    this._done = false;
    this._error = null;
    this._scheduled = null;
    if (targets.length === 0) this._finish();
    else this._schedule();
  }
  _schedule() {
    if (this._scheduled !== null) return;
    this._scheduled = scheduleTask((deadline) => {
      this._scheduled = null;
      this._run(deadline);
    });
  }
  _cancel() {
    if (this._scheduled !== null) this._scheduled();
    this._scheduled = null;
  }
  _initialize() {
    if (this._targets) return;
    let keysLength = this._mode === 2 ? this._keys.length : 1;
    let valueCount = this._input.length * keysLength;
    let rowCount = this._input.length;
    this._targets = new Array(valueCount);
    this._first = new Uint16Array(valueCount * 26);
    this._offsets = new Uint32Array(valueCount + 1);
    this._buildingBeginnings = [];
    this._rowCount = rowCount;
    this._rowWords = rowCount + 31 >> 5;
    this._rowBits = new Uint32Array(this._rowWords * 32);
    this._rows = new Uint32Array(rowCount);
    this._lastRowsLen = 0;
    this._matchedRowsLen = 0;
    this._lastQuery = null;
    this._candidateRows = null;
    this._candidateLength = rowCount;
    this._history = [];
    if (this._mode) {
      this._objects = this._input;
      this._getters = this._keys.map(makeGetter);
    }
    if (this._mode === 2) {
      this._keysLength = keysLength;
      this._bitflags = new Int32Array(rowCount);
    }
  }
  _run(deadline) {
    if (this._done || this._error) return;
    let end = Date.now() + 4;
    let hasTime = () => deadline && !deadline.didTimeout ? deadline.timeRemaining() > 1 : Date.now() < end;
    try {
      this._initialize();
      do
        this._prepareOne();
      while (this._index < this._input.length && hasTime());
      if (this._index === this._input.length) this._complete();
      else this._schedule();
    } catch (error) {
      this._error = error;
      this._done = true;
    }
  }
  _indexRow(row, bitflags) {
    let flags = bitflags >>> 0;
    let word = row >> 5;
    let mask = 1 << (row & 31);
    let words = this._rowWords;
    let bits = this._rowBits;
    while (flags) {
      let lowest = flags & -flags;
      let bit = 31 - Math.clz32(lowest);
      bits[bit * words + word] |= mask;
      flags = (flags & flags - 1) >>> 0;
    }
  }
  _prepareOne() {
    let i = this._index++;
    let mode = this._mode;
    let obj = this._input[i];
    let keysLength = mode === 2 ? this._keysLength : 1;
    let bitflags = 0;
    for (let k = 0; k < keysLength; k++) {
      let value = mode === 0 ? obj : this._getters[k] === null ? obj[this._keys[k]] : this._getters[k](obj);
      let row = mode === 2 ? i * keysLength + k : i;
      let prepared = this._targets[row] = value ? prepTarget(value) : noTarget;
      if (prepared !== noTarget) indexBeginnings(prepared, this._first, row, this._buildingBeginnings);
      this._offsets[row + 1] = this._buildingBeginnings.length;
      bitflags |= prepared._bitflags;
    }
    if (mode === 2) this._bitflags[i] = bitflags;
    this._indexRow(i, bitflags);
  }
  _complete() {
    this._beginnings = Uint16Array.from(this._buildingBeginnings);
    this._buildingBeginnings = this._input = this._getters = this._keys = null;
    this._done = true;
  }
  _bitOffsets(bitflags) {
    let offsetsLen = 0;
    let words = this._rowWords;
    for (let bit = 0; bit < 32; bit++) if (bitflags & 1 << bit) candidateBitOffsets[offsetsLen++] = bit * words;
    return offsetsLen;
  }
  _matchRows(bitflags, fill = false, stop = INF) {
    let offsetsLen = this._bitOffsets(bitflags);
    if (!offsetsLen) {
      if (fill) {
        this._candidateRows = null;
        this._candidateLength = this._rowCount;
      }
      return this._rowCount;
    }
    let bits = this._rowBits;
    let words = this._rowWords;
    let rowsLen = 0;
    for (let word = 0; word < words; word++) {
      let matches = bits[candidateBitOffsets[0] + word];
      for (let i = 1; i < offsetsLen && matches; i++) matches &= bits[candidateBitOffsets[i] + word];
      if (!fill) {
        rowsLen += bitCount(matches);
        if (rowsLen >= stop) return rowsLen;
        continue;
      }
      while (matches) {
        let lowest = matches & -matches;
        this._rows[rowsLen++] = (word << 5) + 31 - Math.clz32(lowest);
        matches = (matches & matches - 1) >>> 0;
      }
    }
    if (fill) {
      this._candidateRows = this._rows;
      this._candidateLength = rowsLen;
    }
    return rowsLen;
  }
  _beginSearch(query) {
    this._matchedRowsLen = 0;
    let previousQuery = this._lastQuery;
    let previousLength = this._lastRowsLen;
    this._lastQuery = null;
    let bitflags = query.bitflags >>> 0;
    if (previousQuery !== null && query._lower.startsWith(previousQuery)) {
      let staticCount = this._matchRows(bitflags, false, previousLength);
      if (previousLength <= staticCount) {
        this._candidateRows = this._rows;
        this._candidateLength = previousLength;
        return;
      }
    }
    this._matchRows(bitflags, true);
  }
  _endSearch(query) {
    this._lastRowsLen = this._matchedRowsLen;
    this._matchedRowsLen = 0;
    this._lastQuery = query._lower || null;
    this._candidateRows = null;
    this._candidateLength = 0;
  }
  _backtrack(query, options) {
    let history = this._history;
    if (history.length < 2 || options?.scoreFn || options?.threshold !== void 0) return null;
    let limit = getLimit(options);
    if (limit === INF) return null;
    let current = history[history.length - 1];
    let value = query._lower;
    if (current.query === value && current.limit === limit && current.results) return copyResults(current.results);
    if (value.length >= current.query.length || !current.query.startsWith(value)) return null;
    let i = history.length - 2;
    while (i >= 0 && history[i].query.length > value.length) i--;
    let entry = history[i];
    if (!entry || entry.query !== value || entry.limit !== limit) return null;
    history.length = i + 1;
    if (!entry.results) return null;
    this._resetSearch();
    return copyResults(entry.results);
  }
  _remember(query, results, options) {
    let history = this._history;
    let limit = getLimit(options);
    if (options?.scoreFn || options?.threshold !== void 0 || limit === INF || results.length > 256) {
      history.length = 0;
      return;
    }
    let value = query._lower;
    let last = history[history.length - 1];
    if (last && !value.startsWith(last.query)) history.length = 0;
    else if (last?.query === value && last.limit === limit) history.pop();
    history.push({ query: value, limit, results: value.length <= 32 ? copyResults(results) : null });
  }
  _resetSearch() {
    this._lastQuery = null;
    this._lastRowsLen = this._matchedRowsLen = this._candidateLength = 0;
    this._candidateRows = null;
  }
  _finish() {
    if (this._error) throw this._error;
    if (this._done) return;
    this._cancel();
    try {
      this._initialize();
      while (this._index < this._input.length) this._prepareOne();
      this._complete();
    } catch (error) {
      this._error = error;
      this._done = true;
      throw error;
    }
  }
};
function copyResult(result) {
  if (result === noTarget) return noTarget;
  if (result instanceof KeysResult) {
    let copy2 = result.map(copyResult);
    copy2.obj = result.obj;
    copy2._score = result._score;
    if (result._partWinners) copy2._partWinners = true;
    return copy2;
  }
  let copy = materialize(result, result.obj);
  if (result._bestKeyScore !== void 0) copy._bestKeyScore = result._bestKeyScore;
  let indexes = result._indexes;
  copy._indexes = indexes.slice(0, indexes.len ?? indexes.length);
  copy._indexes.len = copy._indexes.length;
  return copy;
}
function copyResults(results) {
  let copies = results.map(copyResult);
  copies.total = results.total;
  return copies;
}
function prepTarget(target) {
  if (isPrepared(target)) target = target.target;
  else if (typeof target === "number") target = "" + target;
  else if (typeof target !== "string") target = "";
  let info = lowerInfo(target);
  return newResult(target, -INF, null, info._lower, info.lowerCodes, info.bitflags);
}
function prepQuery(search) {
  if (typeof search === "number") search = "" + search;
  else if (typeof search !== "string") search = "";
  search = remapChars(search).trim();
  let info = lowerInfoRemapped(search);
  info.bitflags &= ~SPACE_BIT;
  info.parts = info.hasSpace ? [...new Set(info._lower.split(/\s+/))].map(prepQuery) : [];
  return info;
}
function getPrepared(target) {
  if (target.length > 999) return prepTarget(target);
  let prepared = targetCache.get(target);
  if (prepared === void 0) targetCache.set(target, prepared = prepTarget(target));
  return prepared;
}
function getQuery(search) {
  if (search.length > 999) return prepQuery(search);
  let prepared = searchCache.get(search);
  if (prepared === void 0) {
    if (searchCache.size >= 512) searchCache.clear();
    searchCache.set(search, prepared = prepQuery(search));
  }
  return prepared;
}
function scanBeginnings(prepared, visit) {
  let target = remapChars(prepared.target);
  let wasUpper = false;
  let wasAlnum = false;
  let count = 0;
  for (let i = 0; i < target.length; i++) {
    let code = target.charCodeAt(i);
    let upper = code >= 65 && code <= 90;
    let alnum = upper || code >= 97 && code <= 122 || code >= 48 && code <= 57;
    let beginning = upper && !wasUpper || !wasAlnum || !alnum;
    wasUpper = upper;
    wasAlnum = alnum;
    if (beginning) {
      count++;
      visit(i);
    }
  }
  prepared._beginningsLen = count;
}
function indexBeginnings(prepared, firstTable, row, packed) {
  if (prepared.target.length >= 65535) return;
  let target = remapChars(prepared.target);
  let lowerCodes = prepared._targetLowerCodes;
  let offset = row * 26;
  let wasUpper = false;
  let wasAlnum = false;
  let count = 0;
  for (let i = 0; i < target.length; i++) {
    let code = target.charCodeAt(i);
    let upper = code >= 65 && code <= 90;
    let alnum = upper || code >= 97 && code <= 122 || code >= 48 && code <= 57;
    let beginning = upper && !wasUpper || !wasAlnum || !alnum;
    wasUpper = upper;
    wasAlnum = alnum;
    if (!beginning) continue;
    count++;
    packed.push(i);
    code = lowerCodes[i];
    if (code >= 97 && code <= 122) {
      let slot = offset + code - 97;
      if (firstTable[slot] === 0) firstTable[slot] = i + 1;
    }
  }
  prepared._beginningsLen = count;
}
function prepareSingleMatch(prepared, searchCode, fallbackIndex) {
  let matchI = fallbackIndex;
  let strict = false;
  scanBeginnings(prepared, (i) => {
    if (!strict && searchCode === prepared._targetLowerCodes[i]) {
      matchI = i;
      strict = true;
    }
  });
  prepared._singleMatchCode = searchCode;
  prepared._singleMatchIndex = matchI;
  prepared._singleMatchStrict = strict;
}
function makeBeginnings(prepared) {
  let beginnings = [];
  scanBeginnings(prepared, (i) => beginnings.push(i));
  return beginnings;
}
function makeNextBeginnings(prepared) {
  let next = [];
  let fill = 0;
  scanBeginnings(prepared, (i) => {
    for (; fill < i; fill++) next[fill] = i;
  });
  for (; fill < prepared.target.length; fill++) next[fill] = prepared.target.length;
  return next;
}
function remapCharacter(char) {
  let remapped = remappings[char];
  if (remapped !== void 0) return remapped;
  if (char.charCodeAt(0) < 128) return char;
  remapped = char.normalize("NFKD").replace(/[\u0300-\u036f]/g, "");
  return remapped.length === 1 ? remapped : char;
}
function remapChars(value) {
  if (customAsciiRemappings) return value.replace(/[\s\S]/g, remapCharacter);
  return /[^\x00-\x7F]|[\\"`]/.test(value) ? value.replace(/[^\x00-\x7F]|[\\"`]/g, remapCharacter) : value;
}
function lowerInfo(value) {
  return lowerInfoRemapped(remapChars(value));
}
function lowerInfoRemapped(value) {
  let lower = value.toLowerCase();
  let lowerCodes = [];
  let bitflags = 0;
  let hasSpace = false;
  for (let i = 0; i < lower.length; i++) {
    let code = lowerCodes[i] = lower.charCodeAt(i);
    if (code === 32) {
      hasSpace = true;
      bitflags |= SPACE_BIT;
      continue;
    }
    let bit = code >= 97 && code <= 122 ? code - 97 : code >= 48 && code <= 57 ? 26 : code <= 127 ? 30 : 31;
    bitflags |= 1 << bit;
  }
  return { lowerCodes, bitflags, hasSpace, _lower: lower };
}
var Result = class {
  get ["indexes"]() {
    return this._indexes.slice(0, this._indexes.len).sort((a, b) => a - b);
  }
  set ["indexes"](value) {
    this._indexes = value;
  }
  ["highlight"](open, close, threshold) {
    return highlight(this, open, close, threshold);
  }
  get ["score"]() {
    return normalizeScore(this._score);
  }
};
var KeysResult = class extends Array {
  get ["score"]() {
    return normalizeScore(this._score);
  }
};
function newResult(target, score2 = -INF, obj = null, lower = "", lowerCodes = null, bitflags = 0) {
  let result = new Result();
  result.target = target;
  result.obj = obj;
  result._score = score2;
  result._indexes = [];
  result._targetLower = lower;
  result._targetLowerCodes = lowerCodes;
  result._nextBeginningIndexes = null;
  result._beginnings = null;
  result._beginningsLen = 0;
  result._singleMatchCode = result._singleMatchIndex = -1;
  result._singleMatchStrict = false;
  result._bitflags = bitflags;
  return result;
}
function materialize(prepared, obj = null) {
  let result = new Result();
  result.target = prepared.target;
  result.obj = obj;
  result._score = prepared._score;
  result._indexes = prepared._indexes;
  return result;
}
function markBestKeyScore(result) {
  let best = -INF;
  for (let i = 0; i < result.length; i++) if (result[i] !== noTarget && result[i]._score > best) best = result[i]._score;
  for (let i = 0; i < result.length; i++) if (result[i] !== noTarget) result[i]._bestKeyScore = best;
  return result;
}
function captureKeysResult(matches, keysLength, obj, score2, partWinners = false) {
  let result = new KeysResult(keysLength);
  for (let k = 0; k < keysLength; k++) result[k] = matches[k];
  result.obj = obj;
  result._score = score2;
  if (partWinners) result._partWinners = true;
  return result;
}
var normalizeScore = (value) => value === -INF ? 0 : value > 1 ? value : Math.E ** (((-value + 1) ** 0.04307 - 1) * -2);
var denormalizeScore = (value) => value === 0 ? -INF : value > 1 ? value : 1 - Math.pow(Math.log(value) / -2 + 1, 1 / 0.04307);
var GOOD_PART_SCORE = denormalizeScore(0.5);
var isPrepared = (value) => typeof value === "object" && typeof value?._bitflags === "number";
function makeGetter(key) {
  if (typeof key === "function") return key;
  let path = Array.isArray(key) ? key : typeof key === "string" && key.includes(".") ? key.split(".") : null;
  if (path === null) return null;
  return (obj) => {
    if (path !== key) {
      let direct = obj[key];
      if (direct !== void 0) return direct;
    }
    for (let i = 0; obj && i < path.length; i++) obj = obj[path[i]];
    return obj;
  };
}
function scoreCeiling(searchLen, targetLen) {
  let lengthPenalty = (targetLen - searchLen) / 2;
  let bonus = 1 + searchLen * searchLen;
  let score2 = -lengthPenalty - lengthPenalty / (bonus * bonus);
  return score2 + Math.min(4, -score2 / 2);
}
function bitCount(value) {
  value -= value >>> 1 & 1431655765;
  value = (value & 858993459) + (value >>> 2 & 858993459);
  return (value + (value >>> 4) & 252645135) * 16843009 >>> 24;
}
function lowerBound(values, start, end, value) {
  while (start < end) {
    let middle = start + end >> 1;
    if (values[middle] < value) start = middle + 1;
    else end = middle;
  }
  return start;
}
function nextBeginning(indexes, start, end, index, targetLen) {
  let next = lowerBound(indexes, start, end, index + 1);
  return next < end ? indexes[next] : targetLen;
}
function isBeginning(indexes, start, end, index) {
  let found = lowerBound(indexes, start, end, index);
  return found < end && indexes[found] === index;
}
function getLimit(options) {
  return (options?.limit ?? 10) || INF;
}
function scheduleTask(run) {
  let id;
  if (typeof requestIdleCallback === "function") {
    id = requestIdleCallback(run, { timeout: 100 });
    return () => typeof cancelIdleCallback === "function" && cancelIdleCallback(id);
  }
  if (typeof setImmediate === "function") {
    id = setImmediate(run);
    return () => typeof clearImmediate === "function" && clearImmediate(id);
  }
  id = setTimeout(run);
  return () => clearTimeout(id);
}
function createHeap() {
  let items = [];
  let length = 0;
  function down() {
    let index = 0;
    let item = items[0];
    for (let child = 1; child < length; child = 1 + index * 2) {
      let right = child + 1;
      index = right < length && items[right]._score < items[child]._score ? right : child;
      items[index - 1 >> 1] = items[index];
    }
    for (let parent = index - 1 >> 1; index > 0 && item._score < items[parent]._score; parent = (index = parent) - 1 >> 1) {
      items[index] = items[parent];
    }
    items[index] = item;
  }
  return {
    add(item) {
      let index = length++;
      for (let parent = index - 1 >> 1; index > 0 && item._score < items[parent]._score; parent = (index = parent) - 1 >> 1) {
        items[index] = items[parent];
      }
      items[index] = item;
    },
    poll() {
      if (!length) return;
      let root = items[0];
      let last = items[--length];
      items[length] = void 0;
      if (length) {
        items[0] = last;
        down();
      }
      return root;
    },
    peek() {
      return length ? items[0] : void 0;
    },
    replaceTop(item) {
      items[0] = item;
      down();
    },
    clear() {
      items.length = length = 0;
    }
  };
}
var INF = Infinity;
var SPACE_BIT = 1 << 27;
var noResults = [];
noResults.total = 0;
var targetCache = /* @__PURE__ */ new Map();
var searchCache = /* @__PURE__ */ new Map();
var simpleMatch = [];
var strictMatch = [];
var seen = [];
var seenAt = [];
var changes = [];
var partials = [];
var spaceScores = [];
var partIndexes = [];
var winnerIndexes = [];
var winnerScores = [];
var winnerKeys = [];
var keyTargets = [];
var keyResults = [];
var candidateBitOffsets = [];
var seenGeneration = 0;
var remappings = {};
var remapFrom = '\\"`\u2018\u2019\u201A\u201B\u201C\u201D\u201E\u201F\xAB\xBB\u2039\u203A\u2010\u2013\u2014\u2212\u2044\u2215\u2026\xF8\xD8\u0142\u0141\u0111\u0110\xF0\xD0\u0131\u0127\u0126\u0167\u0166';
var remapTo = "/''''''''''''''----//.oOlLdDdDihHtT";
for (let i = 0; i < remapFrom.length; i++) remappings[remapFrom[i]] = remapTo[i];
var customAsciiRemappings = false;
var heap = createHeap();
var noTarget = prepTarget("");
var prunedMatch = {};
var fuzzysort_default = { single, go, highlight, score, remap, prepare, snapshot, cleanup };

// src/client/vendor-util-text-search/index.ts
var FUZZY_PREFIX = 4;
var FUZZY_SUBSTRING = 3;
var FUZZY_SUBSEQUENCE = 2;
var SUBSTRING = 1;
var WORD_CHAR = /[\p{L}\p{N}]/u;
var UPPER = /\p{Lu}/u;
var LOWER = /\p{Ll}/u;
var UNSPACED = /[\p{scx=Han}\p{scx=Hira}\p{scx=Kana}\p{scx=Hang}]/u;
function codePointAt(text, index) {
  return String.fromCodePoint(text.codePointAt(index));
}
function codePointBefore(text, index) {
  const low = text.charCodeAt(index - 1);
  const start = low >= 56320 && low <= 57343 && index >= 2 ? index - 2 : index - 1;
  return codePointAt(text, start);
}
function wordStart(text, index) {
  if (index === 0) return true;
  const char = codePointAt(text, index);
  const previous = codePointBefore(text, index);
  return !WORD_CHAR.test(previous) || UNSPACED.test(char) || UPPER.test(char) && LOWER.test(previous);
}
var PRINTABLE_ASCII = /^[\x20-\x7e]*$/;
var DIACRITIC = /[\u0300-\u036f]/gu;
var STROKED = {
  "\xF8": "o",
  "\xD8": "O",
  "\u0142": "l",
  "\u0141": "L",
  "\u0111": "d",
  "\u0110": "D",
  "\xF0": "d",
  "\xD0": "D",
  "\u0131": "i",
  "\u0127": "h",
  "\u0126": "H",
  "\u0167": "t",
  "\u0166": "T"
};
var STROKED_CHAR = /[øØłŁđĐðÐıħĦŧŦ]/gu;
function strip(value) {
  if (PRINTABLE_ASCII.test(value)) return value;
  return value.normalize("NFKD").replace(DIACRITIC, "").normalize("NFKC").replace(STROKED_CHAR, (char) => STROKED[char]);
}
function fold(value) {
  return strip(value).toLowerCase();
}
function prepareKeys(keys, reuse, into) {
  const fuzzy = (keys.fuzzy ?? []).flatMap((value) => {
    if (value === void 0 || value === "") return [];
    let name = into.fuzzy.get(value) ?? reuse?.fuzzy.get(value);
    if (name === void 0) {
      const stripped = strip(value);
      name = { stripped, folded: stripped.toLowerCase(), starts: void 0, tails: /* @__PURE__ */ new Map() };
    }
    into.fuzzy.set(value, name);
    return [name];
  });
  const substring = (keys.substring ?? []).flatMap((value) => {
    if (value === void 0 || value === "") return [];
    const folded = into.substring.get(value) ?? reuse?.substring.get(value) ?? fold(value);
    into.substring.set(value, folded);
    return [folded];
  });
  return { fuzzy, substring };
}
function build(items, keys, reuse) {
  const preparations = { fuzzy: /* @__PURE__ */ new Map(), substring: /* @__PURE__ */ new Map() };
  return { keys: items.map((item) => prepareKeys(keys(item), reuse, preparations)), preparations };
}
function inOrder(term, text) {
  let at = 0;
  for (const char of term) {
    at = text.indexOf(char, at);
    if (at === -1) return false;
    at += char.length;
  }
  return true;
}
function fuzzyNameScore(term, name) {
  if (!inOrder(term.folded, name.folded)) return void 0;
  if (name.starts === void 0) {
    const starts = [];
    let index = 0;
    for (const char of name.stripped) {
      if (wordStart(name.stripped, index)) starts.push(index);
      index += char.length;
    }
    name.starts = starts;
  }
  const first = codePointAt(term.stripped, 0).toLowerCase();
  let best;
  for (const start of name.starts) {
    if (codePointAt(name.stripped, start).toLowerCase() !== first) continue;
    let tail = name.tails.get(start);
    if (tail === void 0) {
      tail = fuzzysort_default.prepare(name.stripped.slice(start));
      name.tails.set(start, tail);
    }
    const result = fuzzysort_default.single(term.stripped, tail);
    if (result !== null && wordStart(name.stripped, start + result.indexes[0])) {
      best = best === void 0 ? result.score : Math.max(best, result.score);
    }
  }
  return best;
}
function termScore(term, keys) {
  let best;
  const take = (score2) => {
    best = best === void 0 ? score2 : Math.max(best, score2);
  };
  for (const name of keys.fuzzy) {
    const at = name.folded.indexOf(term.folded);
    if (at === 0) take(FUZZY_PREFIX);
    else if (at > 0) take(FUZZY_SUBSTRING);
    else {
      const score2 = fuzzyNameScore(term, name);
      if (score2 !== void 0) take(FUZZY_SUBSEQUENCE + Math.min(score2, 0.99));
    }
  }
  for (const text of keys.substring) {
    if (text.includes(term.folded)) take(SUBSTRING);
  }
  return best;
}
var TextSearchIndex = class _TextSearchIndex {
  #items;
  #keys;
  #preparations;
  /**
   * Prepare every key of every item.
   * @param items - candidates in their display order, which ties keep.
   * @param keys - the search text of one item, called once per item here.
   */
  constructor(items, keys) {
    const built = build(items, keys, void 0);
    this.#items = items;
    this.#keys = built.keys;
    this.#preparations = built.preparations;
  }
  /**
   * Build the index of a changed list. Items added, removed, reordered, or
   * changed are all expressed by the complete new list; a key string that this
   * index already prepared is reused instead of prepared again, and strings no
   * item uses any more are not carried over. This index stays valid.
   * @param items - the complete new list in display order.
   * @param keys - the search text of one item, called once per item here.
   * @returns a new index over `items`.
   */
  update(items, keys) {
    const next = new _TextSearchIndex([], keys);
    const built = build(items, keys, this.#preparations);
    next.#items = items;
    next.#keys = built.keys;
    next.#preparations = built.preparations;
    return next;
  }
  /**
   * Filter and rank the indexed items by a query.
   * @param query - the user's search text.
   * @returns the build list itself when the query is blank or holds only
   * combining marks; otherwise the items matching every query term, best total
   * score first and build order on ties.
   */
  search(query) {
    const terms = query.trim().split(/\s+/u).map((term) => ({ stripped: strip(term), folded: fold(term) })).filter((term) => term.folded !== "");
    if (terms.length === 0) return this.#items;
    const ranked = [];
    this.#keys.forEach((itemKeys, index) => {
      let score2 = 0;
      for (const term of terms) {
        const hit = termScore(term, itemKeys);
        if (hit === void 0) return;
        score2 += hit;
      }
      ranked.push({ index, score: score2 });
    });
    ranked.sort((left, right) => right.score - left.score || left.index - right.index);
    return ranked.map((entry) => this.#items[entry.index]);
  }
};

// src/client/native/DeepSeekModelsEditor.tsx
var import_react7 = require("react");
var import_client6 = require("@deepseek-ai/dsh-client-ui-primitives/client");

// src/client/native/ModelRow.tsx
var import_react5 = require("react");
var import_client5 = require("@deepseek-ai/dsh-client-ui-primitives/client");

// src/client/native/ModelInputTypes.tsx
var import_react3 = require("react");
var import_client3 = require("@deepseek-ai/dsh-client-ui-primitives/client");
var import_jsx_runtime4 = require("react/jsx-runtime");
function InputTypeCheckbox({ modality, selected, disabled, model, field, t, onChange }) {
  const isChecked = selected.includes(modality);
  const toggle = (0, import_react3.useCallback)((checked) => {
    const nextSelected = ["text", "image"].filter((value) => value === modality ? checked : selected.includes(value));
    const next = { ...model, [field]: nextSelected };
    if (field === "inputModalities" && !nextSelected.includes("image")) {
      Reflect.deleteProperty(next, "imagePixelBudget");
      Reflect.deleteProperty(next, "imageTargetBytes");
    }
    onChange(next);
  }, [field, modality, model, onChange, selected]);
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
    import_client3.Checkbox,
    {
      label: t(modality === "text" ? "modelInputText" : "modelInputImage"),
      checked: isChecked,
      disabled: disabled || selected.length === 1 && isChecked,
      onChange: toggle
    }
  );
}
function ModelInputTypes({ model, field, position, disabled, fallback, t, onChange }) {
  const modalities = model[field];
  const selected = Array.isArray(modalities) && modalities.length > 0 ? modalities : fallback ?? ["text"];
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("fieldset", { className: ModelsSection_default["modelInputTypes"], "aria-label": `${t("modelInputTypes")} ${String(position)}`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("legend", { className: ModelsSection_default["modelFieldLabel"], children: t("modelInputTypes") }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: ModelsSection_default["modelInputChoices"], children: ["text", "image"].map((modality) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      InputTypeCheckbox,
      {
        modality,
        selected,
        disabled,
        model,
        field,
        t,
        onChange
      },
      modality
    )) })
  ] });
}

// src/client/native/ModelReasoningEfforts.tsx
var import_react4 = require("react");
var import_client4 = require("@deepseek-ai/dsh-client-ui-primitives/client");
var import_jsx_runtime5 = require("react/jsx-runtime");
var INITIAL_LEVELS = ["low", "high", "max"];
function defaultValue(level) {
  return level === "off" ? null : level;
}
function acceptedValue(level, wire) {
  return typeof wire === "string" ? wire.length > 0 : wire === null && level === "off";
}
function readEfforts(model) {
  const value = model["reasoningEfforts"];
  if (value === null) return [];
  if (typeof value !== "object" || Array.isArray(value)) return void 0;
  return Object.entries(value);
}
function withEfforts(model, entries) {
  const next = { ...model };
  if (entries === void 0) {
    next["reasoningEfforts"] = false;
    return next;
  }
  next["reasoningEfforts"] = Object.fromEntries(entries);
  return next;
}
function outsideLevels(only, level, wire) {
  return !only.includes(level) || wire !== level;
}
function validateReasoningEfforts(value, only) {
  for (const [index, model] of modelDrafts(value).entries()) {
    const entries = readEfforts(model);
    if (entries === void 0) continue;
    if (only !== void 0 && entries.some(([level, wire]) => outsideLevels(only, level, wire))) {
      return { index, key: "modelReasoningLevelsOnly" };
    }
    if (entries.some(([level, wire]) => !acceptedValue(level, wire))) return { index, key: "modelReasoningValueRequired" };
    if (!entries.some(([level]) => level !== "off")) return { index, key: "modelReasoningNeedsLevel" };
  }
  return void 0;
}
function ModelReasoningEfforts(props) {
  const { model, levels, levelsOnly, position, disabled, t, onChange } = props;
  const entries = readEfforts(model);
  const [typing, setTyping] = (0, import_react4.useState)(void 0);
  const label = `${t("modelReasoning")} ${String(position)}`;
  const used = entries?.map(([level]) => level) ?? [];
  const write = (0, import_react4.useCallback)((next) => {
    onChange(withEfforts(model, next));
  }, [model, onChange]);
  const replaceAt = (current, index, entry) => current.map((existing, at) => at === index ? entry : existing);
  const changeLevel = (current, index, from, wire, to) => {
    const carried = !levelsOnly && typeof wire === "string" && wire.length > 0 && wire !== from && from !== "off" && to !== "off";
    write(replaceAt(current, index, [to, carried ? wire : defaultValue(to)]));
  };
  const addLevel = (current) => {
    const highest = Math.max(-1, ...used.map((level2) => levels.indexOf(level2)));
    const level = levels.find((candidate, index) => index > highest && !used.includes(candidate)) ?? levels.find((candidate) => !used.includes(candidate));
    if (level === void 0) return;
    write([...current, [level, defaultValue(level)]]);
  };
  const editValue = (current, index, level, text) => {
    setTyping({ level, text });
    const trimmed = text.trim();
    write(replaceAt(current, index, [level, trimmed.length === 0 ? defaultValue(level) : trimmed]));
  };
  const leaveValue = (current, index, level, wire) => {
    setTyping(void 0);
    if (!acceptedValue(level, wire)) write(replaceAt(current, index, [level, defaultValue(level)]));
  };
  const choicesFor = (level) => [
    ...levels.includes(level) ? [] : [level],
    ...levels.filter((choice) => choice === level || !used.includes(choice))
  ];
  const initialEntries = INITIAL_LEVELS.filter((level) => levels.includes(level)).map((level) => [level, defaultValue(level)]);
  const onReasoningChange = (0, import_react4.useCallback)((on) => {
    write(on ? initialEntries : void 0);
  }, [initialEntries, write]);
  const refused = entries?.some(([level, wire]) => !acceptedValue(level, wire)) === true;
  const missingLevel = entries !== void 0 && !used.some((level) => level !== "off");
  const outside = levelsOnly && entries?.some(([level, wire]) => outsideLevels(levels, level, wire)) === true;
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: ModelsSection_default["modelReasoning"], role: "group", "aria-label": label, children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: ModelsSection_default["modelReasoningHead"], children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: `${ModelsSection_default["modelFieldLabel"]} ${ModelsSection_default["modelReasoningLabel"]}`, children: [
        t("modelReasoning"),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_client4.Tooltip, { label: t("modelReasoningHelpText"), side: "right", delayMs: 0, focusDelayMs: 0, portal: true, openOnClick: true, children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: ModelsSection_default["helpButton"], "aria-label": t("modelReasoningHelp"), children: "?" }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
        import_client4.Switch,
        {
          checked: entries !== void 0,
          label,
          disabled,
          onChange: onReasoningChange
        }
      )
    ] }),
    entries === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
      entries.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: ModelsSection_default["modelReasoningRow"], "aria-hidden": "true", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: ModelsSection_default["modelFieldLabel"], children: t("modelReasoningLevel") }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: ModelsSection_default["modelFieldLabel"], children: t("modelReasoningValue") })
      ] }) : null,
      entries.map(([level, wire], index) => (
        // A row is the entry at this position of the stored dict: changing its
        // level edits that entry in place and rows keep no state of their own,
        // so the position is the row's identity. Keying by level would remount
        // the select on every change and drop keyboard focus.
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: ModelsSection_default["modelReasoningRow"], children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
            "select",
            {
              className: `${ModelsSection_default["input"]} ${ModelsSection_default["selectInput"]}`,
              value: level,
              "aria-label": `${t("modelReasoningLevel")} ${String(index + 1)}`,
              disabled,
              onChange: (event) => {
                changeLevel(entries, index, level, wire, event.target.value);
              },
              children: choicesFor(level).map((choice) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("option", { value: choice, children: choice }, choice))
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
            "input",
            {
              className: `${ModelsSection_default["input"]} ${ModelsSection_default["modelReasoningValueInput"]}`,
              type: "text",
              value: typing?.level === level ? typing.text : typeof wire === "string" ? wire : "",
              placeholder: level === "off" ? t("modelReasoningOffValuePlaceholder") : level,
              "aria-label": `${level} ${t("modelReasoningValue")}`,
              "aria-invalid": !acceptedValue(level, wire),
              disabled: disabled || level === "off" || levelsOnly,
              onChange: (event) => {
                editValue(entries, index, level, event.target.value);
              },
              onBlur: () => {
                leaveValue(entries, index, level, wire);
              }
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
            "button",
            {
              type: "button",
              className: `${ModelsSection_default["iconButton"]} ${ModelsSection_default["iconButtonDanger"]}`,
              "aria-label": `${t("modelReasoningRemove")} ${level}`,
              title: t("modelReasoningRemove"),
              disabled,
              onClick: () => {
                write(entries.filter((_entry, at) => at !== index));
              },
              children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_client4.IconTrashOutlineRegular, { size: 14 })
            }
          )
        ] }, index)
      )),
      outside ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: ModelsSection_default["error"], children: t("modelReasoningLevelsOnly") }) : refused ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: ModelsSection_default["error"], children: t("modelReasoningValueRequired") }) : missingLevel ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: ModelsSection_default["error"], children: t("modelReasoningNeedsLevel") }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
        "button",
        {
          type: "button",
          className: ModelsSection_default["addModelButton"],
          disabled: disabled || levels.every((level) => used.includes(level)),
          onClick: () => {
            addLevel(entries);
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_client4.IconPlusOutlineRegular, { size: 14 }),
            t("modelReasoningAdd")
          ]
        }
      )
    ] })
  ] });
}

// src/client/native/ModelRow.tsx
var import_jsx_runtime6 = require("react/jsx-runtime");
function rowHalf(event) {
  const rect = event.currentTarget.getBoundingClientRect();
  return event.clientY < rect.top + rect.height / 2 ? "before" : "after";
}
function textOf(model, field) {
  const value = model[field];
  return typeof value === "string" ? value : "";
}
function ModelRow(props) {
  const { model, position, t, disabled, failures } = props;
  const preview = (0, import_client5.useRowDragPreview)(ModelsSection_default["modelDragPreview"]);
  const rowId = (0, import_react5.useId)();
  const refusal = (field) => {
    const key = failures.get(field);
    if (key === void 0) return { input: {}, reason: null };
    const id2 = `${rowId}-${field}`;
    return { input: { "aria-invalid": true, "aria-describedby": id2 }, reason: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { id: id2, className: ModelsSection_default["error"], children: t(key) }) };
  };
  const draggable = !props.expanded && !disabled;
  const modelField = (field) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: `${ModelsSection_default["modelField"]} ${field === "name" ? ModelsSection_default["modelName"] : ""}`, children: [
    field === "name" ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: `${ModelsSection_default["modelFieldLabel"]} ${ModelsSection_default["modelNameLabel"]}`, children: t("modelName") }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
      "input",
      {
        className: ModelsSection_default["input"],
        type: "text",
        value: textOf(model, field),
        placeholder: t(field === "id" ? "modelId" : "modelName"),
        "aria-label": `${t(field === "id" ? "modelId" : "modelName")} ${String(position)}`,
        disabled,
        ...refusal(field).input,
        onChange: (event) => {
          const value = event.target.value;
          props.onFieldChange(field, field === "name" && value === "" ? void 0 : value);
        },
        onBlur: field === "id" ? (event) => props.onIdBlur?.(event.target.value) : void 0
      }
    ),
    refusal(field).reason
  ] });
  const id = textOf(model, "id");
  const name = textOf(model, "name");
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
    "div",
    {
      className: ModelsSection_default["modelEntry"],
      "data-row-key": props.rowKey,
      "data-invalid": failures.size > 0 || void 0,
      "data-dragging": props.order.dragging || void 0,
      "data-drop-target": props.order.dragging ? void 0 : props.order.target,
      draggable: draggable || void 0,
      onDragStart: draggable ? (event) => {
        event.dataTransfer.effectAllowed = "move";
        event.dataTransfer.setData("application/x-dsh-model-order", String(position));
        props.order.onStart();
        preview.start(event);
      } : void 0,
      onDragEnd: () => {
        if (preview.clear()) props.order.onEnd();
      },
      onDragOver: (event) => {
        if (!props.order.canDrop) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = "move";
        props.order.onOver(rowHalf(event));
      },
      onDragLeave: (event) => {
        if (event.currentTarget.contains(event.relatedTarget)) return;
        props.order.onLeave();
      },
      onDrop: (event) => {
        if (!props.order.canDrop) return;
        event.preventDefault();
        props.order.onDrop(rowHalf(event));
      },
      children: [
        draggable ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: ModelsSection_default["modelGrip"], "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_client5.IconDragDotsFillRegular, {}) }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: ModelsSection_default["modelRow"], "data-expanded": props.expanded || void 0, children: [
          props.expanded ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
            modelField("id"),
            modelField("name")
          ] }) : (
            // A pointer shortcut for the button beside it, which is the control
            // keyboards and assistive technology unfold the row through.
            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: ModelsSection_default["modelSummary"], onClick: props.onToggle, children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: ModelsSection_default["modelSummaryId"], "data-unnamed": id.length === 0 || void 0, children: id.length === 0 ? t("modelId") : id }),
              name.length === 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: ModelsSection_default["modelSummaryName"], children: name })
              ] })
            ] })
          ),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            "button",
            {
              type: "button",
              className: ModelsSection_default["iconButton"],
              "aria-label": `${t("modelAdvanced")} ${String(position)}`,
              "aria-expanded": props.expanded,
              title: t("modelAdvanced"),
              onClick: (event) => {
                event.currentTarget.focus();
                props.onToggle();
              },
              children: props.expanded ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_client5.IconChevronDownOutlineRegular, {}) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_client5.IconChevronRightOutlineRegular, {})
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            "button",
            {
              type: "button",
              className: `${ModelsSection_default["iconButton"]} ${ModelsSection_default["iconButtonDanger"]}`,
              "aria-label": `${t("removeModel")} ${String(position)}`,
              title: t("removeModel"),
              disabled,
              onClick: props.onRemove,
              children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_client5.IconTrashOutlineRegular, { size: 14 })
            }
          ),
          props.expanded ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: ModelsSection_default["modelAdvanced"], children: [
            ["contextWindow", "maxTokens"].map((field) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: ModelsSection_default["modelField"], children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: ModelsSection_default["modelFieldLabel"], children: t(field) }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                "input",
                {
                  className: ModelsSection_default["input"],
                  type: "text",
                  inputMode: "numeric",
                  value: props[field].value,
                  placeholder: props[field].placeholder,
                  "aria-label": `${t(field)} ${String(position)}`,
                  disabled,
                  ...refusal(field).input,
                  onChange: (event) => {
                    props[field].onChange(event.target.value);
                  },
                  onBlur: props[field].onBlur
                }
              ),
              refusal(field).reason
            ] }, field)),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              ModelInputTypes,
              {
                model,
                field: props.inputField,
                position,
                fallback: props.inputFallback,
                disabled: disabled || props.inputLoading === true,
                t,
                onChange: props.onChange
              }
            ),
            props.reasoningLevels !== void 0 && props.reasoningLevels.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              ModelReasoningEfforts,
              {
                model,
                levels: props.reasoningLevels,
                levelsOnly: props.reasoningLevelsOnly === true,
                position,
                disabled,
                t,
                onChange: props.onChange
              }
            ) : null
          ] }) : null
        ] })
      ]
    }
  );
}

// src/client/native/useModelRows.ts
var import_react6 = require("react");
var UNMARKED = /* @__PURE__ */ new Set();
function shownFailures(marked, failing) {
  return new Map([...failing].filter(([field]) => marked.has(field)));
}
function createRow(key, expanded = false) {
  return { key, expanded, editing: /* @__PURE__ */ new Map(), marked: UNMARKED };
}
function unnamed(model) {
  const id = model["id"];
  return typeof id !== "string" || id.length === 0;
}
function useModelRows(models, onChange, disabled, check) {
  const nextKey = (0, import_react6.useRef)(0);
  const [stored, setRows] = (0, import_react6.useState)(() => models.map(() => createRow(nextKey.current++)));
  const [dragged, setDragged] = (0, import_react6.useState)();
  const [target, setTarget] = (0, import_react6.useState)();
  const entries = models.map((model, index) => ({ model, state: stored[index] ?? createRow(nextKey.current++, unnamed(model)) }));
  const rows = entries.map((entry) => entry.state);
  const [listOpen, setListOpen] = (0, import_react6.useState)(true);
  const [attempt, setAttempt] = (0, import_react6.useState)(check.attempt);
  if (attempt !== check.attempt) {
    setAttempt(check.attempt);
    setRows(rows.map((row, index) => {
      const marked = check.failing[index];
      return marked.size === 0 ? { ...row, marked: UNMARKED } : { ...row, marked, expanded: true };
    }));
    if (check.failing.some((marked) => marked.size > 0)) setListOpen(true);
  } else if (stored.length !== models.length) setRows(rows);
  const endDrag = () => {
    setDragged(void 0);
    setTarget(void 0);
  };
  const move = (from, to) => {
    if (disabled || from === to || from < 0) return;
    const order = [...entries];
    const moved = order.splice(from, 1);
    order.splice(to, 0, ...moved);
    setRows(order.map((entry) => entry.state));
    onChange(order.map((entry) => entry.model));
  };
  return {
    rows: entries.map(({ model, state }, index) => ({
      ...state,
      model,
      order: {
        dragging: dragged === state.key,
        target: target?.key === state.key ? target.half : void 0,
        canDrop: !disabled && dragged !== void 0,
        onStart: () => {
          setDragged(state.key);
        },
        onEnd: endDrag,
        onOver: (half) => {
          setTarget((current) => current?.key === state.key && current.half === half ? current : { key: state.key, half });
        },
        onLeave: () => {
          setTarget((current) => current?.key === state.key ? void 0 : current);
        },
        onDrop: (half) => {
          const from = rows.findIndex((row) => row.key === dragged);
          const insertion = index + (half === "after" ? 1 : 0);
          move(from, insertion > from ? insertion - 1 : insertion);
          endDrag();
        }
      }
    })),
    listOpen,
    setListOpen,
    toggle: (index) => {
      setRows(rows.map((row, at) => at === index ? { ...row, expanded: !row.expanded } : row));
    },
    edit: (index, field, text) => {
      setRows(rows.map((row, at) => {
        if (at !== index) return row;
        const editing = new Map(row.editing);
        if (text === void 0) editing.delete(field);
        else editing.set(field, text);
        return { ...row, editing };
      }));
    },
    forget: (removed) => {
      setRows(rows.filter((_row, index) => !removed.has(index)));
      endDrag();
    },
    reset: () => {
      setRows(models.map(() => createRow(nextKey.current++)));
      endDrag();
    }
  };
}

// src/client/native/DeepSeekModelsEditor.tsx
var import_jsx_runtime7 = require("react/jsx-runtime");
var CAPACITY_PATTERN = /^(\d+(?:\.\d+)?)([km])?$/i;
var CAPACITY_SCALE = { k: 1e3, m: 1e6 };
function parseCapacity(text) {
  const trimmed = text.trim();
  if (trimmed.length === 0) return void 0;
  const match = CAPACITY_PATTERN.exec(trimmed);
  if (match === null) return Number.NaN;
  const suffix = match[2]?.toLowerCase();
  const scale = suffix === "k" || suffix === "m" ? CAPACITY_SCALE[suffix] : 1;
  const scaled = Number(match[1]) * scale;
  const rounded = Math.round(scaled);
  return Math.abs(scaled - rounded) < 1e-6 ? rounded : scaled;
}
function formatCapacity(value) {
  if (!Number.isInteger(value) || value <= 0) return String(value);
  if (value % CAPACITY_SCALE.m === 0) return `${String(value / CAPACITY_SCALE.m)}M`;
  if (value % CAPACITY_SCALE.k === 0) return `${String(value / CAPACITY_SCALE.k)}K`;
  return String(value);
}
function modelDrafts(value) {
  if (!Array.isArray(value)) return [];
  return value.map((entry) => typeof entry === "object" && entry !== null && !Array.isArray(entry) ? entry : {});
}
function modelRowFailures(value) {
  const seen2 = /* @__PURE__ */ new Set();
  return modelDrafts(value).map((model) => {
    const failures = /* @__PURE__ */ new Map();
    const id = model["id"];
    const trimmed = typeof id === "string" ? id.trim() : "";
    if (trimmed.length === 0) failures.set("id", "modelIdRequired");
    else if (seen2.has(trimmed)) failures.set("id", "modelIdDuplicate");
    else seen2.add(trimmed);
    const name = model["name"];
    if (name !== void 0 && (typeof name !== "string" || name.length === 0)) failures.set("name", "modelNameInvalid");
    const contextWindow = model["contextWindow"];
    if (contextWindow !== void 0 && (typeof contextWindow !== "number" || !Number.isInteger(contextWindow) || contextWindow <= 0)) {
      failures.set("contextWindow", "modelContextInvalid");
    }
    const maxTokens = model["maxTokens"];
    if (maxTokens !== void 0 && (typeof maxTokens !== "number" || !Number.isInteger(maxTokens) || maxTokens <= 0)) {
      failures.set("maxTokens", "modelMaxTokensInvalid");
    }
    return failures;
  });
}
function validateDeepSeekModels(value) {
  if (value === void 0) return void 0;
  for (const [index, failures] of modelRowFailures(value).entries()) {
    for (const key of failures.values()) return { index, key };
  }
  return void 0;
}

// src/client/native/ModelListEditor.tsx
var import_jsx_runtime8 = require("react/jsx-runtime");
function textOf2(model, key) {
  const value = model[key];
  return typeof value === "string" ? value : "";
}
function numberOf(model, key) {
  const value = model[key];
  return typeof value === "number" ? value : void 0;
}
var CAPACITY_HINT = {
  contextWindow: "1M",
  maxTokens: "128K"
};
function capacitySpelling(value) {
  return value === void 0 ? "" : formatCapacity(value);
}
function adopt(candidate) {
  const name = displayNameOfModel(candidate.id, candidate.name);
  return {
    id: candidate.id,
    ...name.length === 0 ? {} : { name },
    ...candidate.contextWindow === void 0 ? {} : { contextWindow: candidate.contextWindow },
    ...candidate.maxTokens === void 0 ? {} : { maxTokens: candidate.maxTokens },
    ...candidate.inputModalities === void 0 ? {} : { input: [...candidate.inputModalities] }
  };
}
function ModelRowItem({
  index,
  model,
  rowKey,
  order,
  expanded,
  failures,
  inputFallback,
  inputLoading,
  reasoningLevels,
  reasoningLevelsOnly,
  disabled,
  t,
  models,
  onChange,
  patch,
  rowState
}) {
  const capacity = (field) => ({
    value: rowState.rows[index]?.editing.get(field) ?? capacitySpelling(numberOf(model, field)),
    placeholder: CAPACITY_HINT[field],
    onChange: (text) => {
      rowState.edit(index, field, text);
      patch(index, { [field]: parseCapacity(text) });
    }
  });
  const changeField = (0, import_react8.useCallback)((field, value) => {
    if (field !== "id") {
      patch(index, { name: value });
      return;
    }
    const nextId = value ?? "";
    const previousId = textOf2(model, "id").trim();
    const name = textOf2(model, "name").trim();
    const nameIsGenerated = name.length === 0 || name === previousId || name === modelDisplayName(previousId);
    if (nameIsGenerated) {
      const generated = modelDisplayName(nextId);
      patch(index, generated.length === 0 ? { id: nextId, name: void 0 } : { id: nextId, name: generated });
      return;
    }
    patch(index, { id: nextId });
  }, [index, model, patch]);
  const changeModel = (0, import_react8.useCallback)((next) => {
    onChange(models.map((row, at) => at === index ? next : row));
  }, [index, models, onChange]);
  const toggleRow = (0, import_react8.useCallback)(() => {
    rowState.toggle(index);
  }, [index, rowState]);
  const idBlur = (0, import_react8.useCallback)((value) => {
    const id = value.trim();
    const name = textOf2(model, "name").trim();
    const patch2 = {};
    if (id !== value) patch2.id = id;
    if (id.length > 0 && (name.length === 0 || name === id)) {
      const generated = modelDisplayName(id);
      if (generated.length > 0 && generated !== name) patch2.name = generated;
    }
    if (Object.keys(patch2).length > 0) {
      onChange(models.map((row, at) => at === index ? { ...row, ...patch2 } : row));
    }
  }, [index, model, models, onChange]);
  const removeRow = (0, import_react8.useCallback)(() => {
    onChange(models.filter((_model, at) => at !== index));
    rowState.forget(/* @__PURE__ */ new Set([index]));
  }, [index, models, onChange, rowState]);
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
    ModelRow,
    {
      rowKey,
      order,
      model,
      position: index + 1,
      inputField: "input",
      inputFallback,
      inputLoading,
      reasoningLevels,
      reasoningLevelsOnly,
      expanded,
      failures,
      disabled,
      t,
      contextWindow: capacity("contextWindow"),
      maxTokens: capacity("maxTokens"),
      onFieldChange: changeField,
      onChange: changeModel,
      onIdBlur: idBlur,
      onToggle: toggleRow,
      onRemove: removeRow
    }
  );
}
function ModelListEditor(props) {
  const { models, onChange, probe, operations, t, disabled, onBusyChange } = props;
  const { catalogProvider } = props;
  const [busy, setBusy] = (0, import_react8.useState)(false);
  (0, import_react8.useEffect)(() => {
    onBusyChange(busy);
  }, [busy, onBusyChange]);
  const [failure, setFailure] = (0, import_react8.useState)(void 0);
  const [inheritedCatalog, setInheritedCatalog] = (0, import_react8.useState)(void 0);
  (0, import_react8.useEffect)(() => {
    if (catalogProvider === void 0) return;
    let current = true;
    void operations.discoverModels(probe.settingsNs, { provider: catalogProvider }).then((answer) => {
      if (!current) return;
      setInheritedCatalog({ provider: catalogProvider, models: answer.kind === "found" ? answer.models : [] });
      setFailure(answer.kind === "refused" ? answer.message : void 0);
    });
    return () => {
      current = false;
    };
  }, [catalogProvider, operations, probe.settingsNs]);
  const catalog = inheritedCatalog?.provider === catalogProvider ? inheritedCatalog?.models : void 0;
  const inputDefaults = (0, import_react8.useMemo)(() => new Map(catalog?.map((model) => [model.id, model.inputModalities])), [catalog]);
  const [candidates, setCandidates] = (0, import_react8.useState)(void 0);
  const [flipped, setFlipped] = (0, import_react8.useState)(/* @__PURE__ */ new Set());
  const [candidateQuery, setCandidateQuery] = (0, import_react8.useState)("");
  const failures = modelRowFailures(models);
  const reasoningOnly = props.reasoningLevelsOnly === true ? props.reasoningLevels : void 0;
  const failing = failures.map((row, index) => {
    const reasoningFails = props.reasoningLevels !== void 0 && props.reasoningLevels.length > 0 && validateReasoningEfforts([models[index]], reasoningOnly) !== void 0;
    return /* @__PURE__ */ new Set([...row.keys(), ...reasoningFails ? ["reasoning"] : []]);
  });
  const rowState = useModelRows(models, onChange, disabled, { attempt: props.attempt, failing });
  const patch = (0, import_react8.useCallback)((index, next) => {
    onChange(models.map((model, at) => {
      if (at !== index) return model;
      const cleared = new Set(
        Object.entries(next).filter(([, value]) => value === void 0 || value === "").map(([key]) => key)
      );
      return Object.fromEntries(
        Object.entries({ ...model, ...next }).filter(([key]) => !cleared.has(key))
      );
    }));
  }, [models, onChange]);
  const fetchModels = (0, import_react8.useCallback)(async () => {
    setBusy(true);
    setFailure(void 0);
    try {
      const answer = await operations.discoverModels(probe.settingsNs, {
        ...probe.provider === void 0 ? {} : { provider: probe.provider },
        ...probe.baseURL === void 0 || probe.baseURL.length === 0 ? {} : { baseURL: probe.baseURL },
        ...probe.api === void 0 ? {} : { api: probe.api },
        ...probe.apiKey === void 0 ? {} : { apiKey: probe.apiKey }
      });
      if (answer.kind === "refused") {
        setFailure(answer.message);
        return;
      }
      const found = answer.models;
      if (catalogProvider !== void 0) setInheritedCatalog({ provider: catalogProvider, models: found });
      if (found.length === 0) {
        setFailure(t("fetchEmpty"));
        return;
      }
      setCandidateQuery("");
      setFlipped(/* @__PURE__ */ new Set());
      setCandidates([...new Map(found.map((model) => [model.id, model])).values()]);
    } finally {
      setBusy(false);
    }
  }, [catalogProvider, operations, probe, t]);
  const onFetch = (0, import_react8.useCallback)(() => {
    void fetchModels();
  }, [fetchModels]);
  const closePicker = (0, import_react8.useCallback)(() => {
    setCandidates(void 0);
    setFlipped(/* @__PURE__ */ new Set());
    setCandidateQuery("");
  }, []);
  const configuredIds = new Set(models.map((model) => textOf2(model, "id")).filter((id) => id.length > 0));
  const pickedByDefault = (id) => configuredIds.size === 0 || configuredIds.has(id);
  const isPicked = (id) => pickedByDefault(id) !== flipped.has(id);
  const activeCandidates = candidates ?? [];
  const candidateIndex = (0, import_react8.useMemo)(
    () => new TextSearchIndex(candidates ?? [], (candidate) => ({ fuzzy: [candidate.id, candidate.name] })),
    [candidates]
  );
  const listed = new Set(activeCandidates.map((candidate) => candidate.id));
  const removedRows = /* @__PURE__ */ new Set();
  models.forEach((model, at) => {
    const id = textOf2(model, "id");
    if (listed.has(id) && !isPicked(id)) removedRows.add(at);
  });
  const keptRows = models.filter((_model, at) => !removedRows.has(at));
  const keptIds = new Set(keptRows.map((model) => textOf2(model, "id")));
  const addedRows = activeCandidates.filter((candidate) => isPicked(candidate.id) && !keptIds.has(candidate.id)).map(adopt);
  const emptiesList = models.length > 0 && keptRows.length === 0 && addedRows.length === 0;
  const adoptPicked = (0, import_react8.useCallback)(() => {
    onChange([...keptRows, ...addedRows]);
    rowState.forget(removedRows);
    closePicker();
  }, [addedRows, closePicker, keptRows, onChange, removedRows, rowState]);
  const toggle = (id) => {
    setFlipped((current) => {
      const next = new Set(current);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  };
  const visibleCandidates = candidateIndex.search(candidateQuery);
  const allVisibleCandidatesPicked = visibleCandidates.length > 0 && visibleCandidates.every((candidate) => isPicked(candidate.id));
  const toggleVisibleCandidates = (0, import_react8.useCallback)(() => {
    const target = !allVisibleCandidatesPicked;
    setFlipped((current) => {
      const next = new Set(current);
      for (const candidate of visibleCandidates) {
        if (pickedByDefault(candidate.id) === target) next.delete(candidate.id);
        else next.add(candidate.id);
      }
      return next;
    });
  }, [allVisibleCandidatesPicked, pickedByDefault, visibleCandidates]);
  const askable = probe.provider !== void 0 || probe.baseURL !== void 0 && probe.baseURL.length > 0;
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
    FoldSection,
    {
      title: t("models"),
      open: rowState.listOpen,
      onToggle: rowState.setListOpen,
      ...props.collapsible === false ? { collapsible: false } : {},
      status: props.overridden === true && props.onReset !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: ModelsSection_default["foldMeta"], children: t("modelsCustomized") }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
          "button",
          {
            type: "button",
            className: ModelsSection_default["textAction"],
            disabled,
            onClick: () => {
              rowState.reset();
              props.onReset?.();
            },
            children: t("resetModels")
          }
        )
      ] }) : void 0,
      actions: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
        import_client7.Button,
        {
          variant: "outline",
          size: "sm",
          disabled: disabled || busy || !askable || props.probeBlocked !== void 0,
          title: props.probeBlocked !== void 0 ? t(props.probeBlocked) : askable ? void 0 : t("fetchNeedsBaseUrl"),
          onClick: onFetch,
          children: busy ? t("fetching") : t("fetchModels")
        }
      ),
      notice: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
        props.listFailure === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: ModelsSection_default["error"], children: props.listFailure }),
        failure === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: ModelsSection_default["error"], children: failure })
      ] }),
      children: [
        models.length === 0 && catalogProvider !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: ModelsSection_default["modelEmpty"], children: t("modelsInherited") }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_client7.AnimatedRows, { className: ModelsSection_default["modelList"], rowKeys: rowState.rows.map((row) => String(row.key)), ready: true, resetKey: "", children: rowState.rows.map(({ model, key, expanded, order, marked }, index) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
          ModelRowItem,
          {
            index,
            model,
            rowKey: key,
            order,
            expanded,
            failures: shownFailures(marked, failures[index]),
            inputFallback: inputDefaults.get(textOf2(model, "id")) ?? props.defaultInput,
            inputLoading: catalogProvider !== void 0 && catalog === void 0,
            reasoningLevels: props.reasoningLevels,
            reasoningLevelsOnly: props.reasoningLevelsOnly,
            disabled,
            t,
            models,
            onChange,
            patch,
            rowState
          },
          key
        )) }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
          "button",
          {
            type: "button",
            className: ModelsSection_default["addModelButton"],
            disabled,
            onClick: () => {
              onChange([...models, { id: "" }]);
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_client7.IconPlusOutlineRegular, { size: 14 }),
              t("addModel")
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
          import_client7.Modal,
          {
            open: candidates !== void 0,
            onClose: closePicker,
            title: t("fetchTitle"),
            closeLabel: t("close"),
            description: t("fetchDescription"),
            className: ModelsSection_default["fetchDialog"],
            footer: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_client7.Button, { variant: "outline", onClick: closePicker, children: t("cancel") }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                import_client7.Button,
                {
                  variant: "outline",
                  disabled: emptiesList,
                  title: emptiesList ? t("fetchKeepOne") : void 0,
                  onClick: adoptPicked,
                  children: t("fetchAdopt")
                }
              )
            ] }),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: ModelsSection_default["candidateToolbar"], children: [
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                  "input",
                  {
                    className: `${ModelsSection_default["input"]} ${ModelsSection_default["candidateSearch"]}`,
                    type: "search",
                    value: candidateQuery,
                    placeholder: t("fetchSearch"),
                    "aria-label": t("fetchSearch"),
                    onChange: (event) => {
                      setCandidateQuery(event.target.value);
                    }
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                  import_client7.Button,
                  {
                    variant: "ghost",
                    size: "sm",
                    disabled: visibleCandidates.length === 0,
                    onClick: toggleVisibleCandidates,
                    children: t(allVisibleCandidatesPicked ? "fetchDeselectAll" : "fetchSelectAll")
                  }
                )
              ] }),
              visibleCandidates.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: ModelsSection_default["candidateEmpty"], role: "status", children: t("fetchNoMatches") }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("ul", { className: ModelsSection_default["candidateList"], children: visibleCandidates.map((candidate) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("li", { className: ModelsSection_default["candidate"], children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("label", { className: ModelsSection_default["candidateLabel"], children: [
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                  "input",
                  {
                    type: "checkbox",
                    checked: isPicked(candidate.id),
                    onChange: () => {
                      toggle(candidate.id);
                    }
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: ModelsSection_default["candidateId"], title: candidate.name ?? candidate.id, children: candidate.id })
              ] }) }, candidate.id)) })
            ]
          }
        )
      ]
    }
  );
}

// src/client/native/apiKey.ts
var LEGAL_API_KEY = /^[\x21-\x7E]+$/;
var ENV_LINE = /^[A-Z][A-Z0-9_]*=[^=]/;
function isQuoted(value) {
  const first = value[0];
  if (first !== '"' && first !== "'" && first !== "`") return false;
  return value.length > 1 && value.endsWith(first);
}
function apiKeyFailure(draft) {
  if (draft.length === 0) return void 0;
  const value = draft.trim();
  if (value.length === 0) return "keyBlank";
  if (ENV_LINE.test(value) || isQuoted(value)) return "keyIllegalCharacters";
  if (!LEGAL_API_KEY.test(value)) return "keyIllegalCharacters";
  return void 0;
}

// src/client/native/useInvalidFocus.ts
var import_react9 = require("react");
function useInvalidFocus(attempt) {
  const card = (0, import_react9.useRef)(null);
  (0, import_react9.useEffect)(() => {
    if (attempt > 0) card.current?.querySelector('[aria-invalid="true"]')?.focus();
  }, [attempt]);
  return card;
}

// src/client/native/RetryPolicyEditor.tsx
var import_react10 = require("react");
var import_client8 = require("@deepseek-ai/dsh-client-ui-primitives/client");
var import_jsx_runtime9 = require("react/jsx-runtime");
var LABELS = /* @__PURE__ */ new Map([
  ["normal", "retryModeNormal"],
  ["always", "retryModeAlways"],
  ["maxRetries", "retryMaxRetries"],
  ["retryableCodes", "retryCodes"],
  ["backoff", "retryBackoff"],
  ["initialDelayMs", "retryInitialDelay"],
  ["maxDelayMs", "retryMaxDelay"],
  ["jitterRatio", "retryJitter"]
]);
var MODE_HINTS = /* @__PURE__ */ new Map([["always", "retryAlwaysHint"]]);
var CODE_LABELS = /* @__PURE__ */ new Map([
  ["EMPTY_RESPONSE", "retryCodeEmptyResponse"],
  ["INVALID_TOOL_ARGUMENTS", "retryCodeInvalidToolArguments"],
  ["RATE_LIMIT", "retryCodeRateLimit"],
  ["SERVER", "retryCodeServer"],
  ["TIMEOUT", "retryCodeTimeout"],
  ["TRANSPORT", "retryCodeTransport"],
  ["STREAM_CLOSED", "retryCodeStreamClosed"],
  ["MALFORMED_RESPONSE", "retryCodeMalformedResponse"],
  ["QUOTA", "retryCodeQuota"]
]);
var DECIMAL = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/iu;
var DELAY_ORDER = [["backoff", "initialDelayMs"], ["backoff", "maxDelayMs"]];
function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function fieldAt(value, path) {
  return path.reduce((node, key) => isRecord(node) ? node[key] : void 0, value);
}
function modeOf(branch) {
  const mode = branch.dict?.["mode"]?.value;
  return typeof mode === "string" ? mode : void 0;
}
function choicesOf(node) {
  return (node.inner?.list ?? []).flatMap((branch) => {
    const value = branch.type === "const" ? branch.value : void 0;
    return typeof value === "string" ? [value] : [];
  });
}
function fieldsOf(node) {
  return Object.entries(node.dict ?? {}).filter(([key]) => key !== "mode");
}
function retryPolicyDefaults(schema, node, inherited) {
  const branches = new Map((node.list ?? []).flatMap((branch) => {
    const mode = modeOf(branch);
    return mode === void 0 ? [] : [[mode, branch]];
  }));
  const modes = [...branches.keys()];
  const stored = schema.getPath(inherited, ["mode"]);
  return {
    modes,
    mode: typeof stored === "string" && branches.has(stored) ? stored : modes[0] ?? "",
    branch: (mode) => typeof mode === "string" ? branches.get(mode) : void 0,
    value: (branch, path) => {
      const value = schema.getPath(inherited, path);
      if (value !== void 0) return value;
      const fallback = schema.nodeAtPath(branch, path)?.meta.default;
      return fallback;
    }
  };
}
function numberFailure(node, value, t) {
  if (typeof value !== "number" || !Number.isFinite(value)) return t("retryValueNumber");
  const { min, max, step } = node.meta;
  if (step === 1 && !Number.isInteger(value)) return t("retryValueInteger");
  if (min === Number.MIN_VALUE && value <= 0) return t("retryValuePositive");
  if (typeof min === "number" && value < min) return t("retryValueMin").replace("{min}", () => String(min));
  if (typeof max === "number" && value > max) return t("retryValueMax").replace("{max}", () => String(max));
  return void 0;
}
function retryPolicyFailure(schema, node, policy, defaults, t) {
  if (policy === void 0) return void 0;
  const whole = () => {
    const message = schema.validate(node, policy);
    return message === void 0 ? void 0 : { message };
  };
  if (!isRecord(policy)) return whole();
  const branch = defaults.branch(policy["mode"]);
  if (branch === void 0) return whole();
  const read = (path) => schema.getPath(policy, path) ?? defaults.value(branch, path);
  const check = (owner, base) => {
    for (const [key, field] of fieldsOf(owner)) {
      const path = [...base, key];
      if (field.type === "object") {
        const nested = check(field, path);
        if (nested !== void 0) return nested;
      } else if (field.type === "number") {
        const value = read(path);
        const message = value === void 0 ? void 0 : numberFailure(field, value, t);
        if (message !== void 0) return { message, path };
      } else if (field.type === "array") {
        const stored = schema.getPath(policy, path);
        if (stored === void 0) continue;
        if (schema.validate(field, stored) !== void 0) return { message: t("retryCodesInvalid"), path };
        if (Array.isArray(stored) && new Set(stored).size !== stored.length) return { message: t("retryCodesDuplicate"), path };
      }
    }
    return void 0;
  };
  const failure = check(branch, []);
  if (failure !== void 0) return failure;
  const [lowerPath, upperPath] = DELAY_ORDER;
  const lower = read(lowerPath);
  const upper = read(upperPath);
  if (typeof lower === "number" && typeof upper === "number" && lower > upper) {
    return { message: t("retryDelayOrder"), path: lowerPath };
  }
  return whole();
}
function textOf3(value) {
  return typeof value === "number" || typeof value === "string" ? String(value) : "";
}
function withField(policy, path, value) {
  const [key, ...rest] = path;
  if (key === void 0) return policy;
  const result = { ...policy };
  const prior = result[key];
  const next = rest.length === 0 ? value : withField(isRecord(prior) ? prior : {}, rest, value);
  if (next === void 0 || isRecord(next) && Object.keys(next).length === 0) Reflect.deleteProperty(result, key);
  else result[key] = next;
  return result;
}
function writeCodes(policy, path, next, inherited, onChange) {
  const inherits = next.length === inherited.length && next.every((value) => inherited.includes(value));
  onChange(withField(policy, path, inherits ? void 0 : [...next]));
}
function RetryCodeCheckbox({ code, labelText, checked, disabled, choices, selected, policy, path, inherited, onChange }) {
  const toggle = (0, import_react10.useCallback)((next) => {
    writeCodes(policy, path, choices.filter((value) => value === code ? next : selected.includes(value)), inherited, onChange);
  }, [choices, code, inherited, onChange, path, policy, selected]);
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_client8.Checkbox, { label: labelText, checked, disabled, onChange: toggle });
}
function RetryPolicyEditor(props) {
  const { t, disabled, defaults, failure } = props;
  const current = isRecord(props.policy) ? props.policy : {};
  const branch = defaults.branch(current["mode"]);
  const mode = branch === void 0 ? void 0 : String(current["mode"]);
  const [texts, setTexts] = (0, import_react10.useState)({});
  const [added, setAdded] = (0, import_react10.useState)({});
  const [openFolds] = (0, import_react10.useState)(() => new Set(Object.keys(current).filter((key) => isRecord(current[key]))));
  const label = (key) => {
    const labelKey = LABELS.get(key);
    return labelKey === void 0 ? key : t(labelKey);
  };
  const invalidAt = (path) => failure?.path?.join(".") === path.join(".");
  const numberField = (root, path, node, className) => {
    const id = path.join(".");
    const invalid = invalidAt(path);
    const storedValue = fieldAt(current, path);
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("label", { className, children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: ModelsSection_default["modelFieldLabel"], children: label(path[path.length - 1]) }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
        "input",
        {
          className: ModelsSection_default["input"],
          type: "text",
          inputMode: node.meta.step === 1 ? "numeric" : "decimal",
          value: texts[id] ?? textOf3(storedValue),
          placeholder: textOf3(defaults.value(root, path)),
          "aria-invalid": invalid,
          "aria-describedby": invalid ? props.failureId : void 0,
          disabled,
          onChange: (event) => {
            const trimmed = event.target.value.trim();
            setTexts((previous) => ({ ...previous, [id]: trimmed.length === 0 ? "" : event.target.value }));
            const value = DECIMAL.test(trimmed) ? Number(trimmed) : trimmed;
            props.onChange(withField(current, path, value === "" ? void 0 : value));
          }
        }
      )
    ] }, id);
  };
  const codesField = (root, path, node) => {
    const id = path.join(".");
    const strings = (value) => Array.isArray(value) ? value.filter((code) => typeof code === "string") : [];
    const inherited = strings(defaults.value(root, path));
    const storedCodes = fieldAt(current, path);
    const selected = Array.isArray(storedCodes) ? strings(storedCodes) : inherited;
    const choices = [.../* @__PURE__ */ new Set([...choicesOf(node), ...inherited, ...selected, ...added[id] ?? []])];
    const invalid = invalidAt(path);
    const draftCode = (texts[id] ?? "").trim();
    const add = () => {
      if (draftCode.length === 0) return;
      setAdded((previous) => ({ ...previous, [id]: [.../* @__PURE__ */ new Set([...previous[id] ?? [], draftCode])] }));
      setTexts((previous) => ({ ...previous, [id]: "" }));
      if (!selected.includes(draftCode)) writeCodes(current, path, [...selected, draftCode], inherited, props.onChange);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
      "fieldset",
      {
        className: ModelsSection_default["modelInputTypes"],
        "aria-invalid": invalid,
        "aria-describedby": invalid ? props.failureId : void 0,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("legend", { className: ModelsSection_default["modelFieldLabel"], children: label(path[path.length - 1]) }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: ModelsSection_default["retryCodeChoices"], children: choices.map((code) => {
            const labelKey = CODE_LABELS.get(code);
            return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
              RetryCodeCheckbox,
              {
                code,
                labelText: labelKey === void 0 ? code : t(labelKey),
                checked: selected.includes(code),
                disabled: disabled || selected.length === 1 && selected.includes(code),
                choices,
                selected,
                policy: current,
                path,
                inherited,
                onChange: props.onChange
              },
              code
            );
          }) }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: ModelsSection_default["retryCodeAdd"], children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
              "input",
              {
                className: ModelsSection_default["input"],
                type: "text",
                value: texts[id] ?? "",
                placeholder: t("retryCodeCustom"),
                "aria-label": t("retryCodeCustom"),
                disabled,
                onChange: (event) => {
                  const value = event.target.value;
                  setTexts((previous) => ({ ...previous, [id]: value }));
                },
                onKeyDown: (event) => {
                  if (event.key !== "Enter" || event.nativeEvent.isComposing) return;
                  event.preventDefault();
                  add();
                }
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
              "button",
              {
                type: "button",
                className: ModelsSection_default["secondaryButton"],
                disabled: disabled || draftCode.length === 0,
                onClick: add,
                children: t("retryCodeAdd")
              }
            )
          ] })
        ]
      },
      path.join(".")
    );
  };
  const fields = (root, owner, base) => fieldsOf(owner).map(([key, node]) => {
    const path = [...base, key];
    if (node.type === "number") {
      return numberField(root, path, node, base.length === 0 ? `${ModelsSection_default["modelField"]} ${ModelsSection_default["retryCount"]}` : ModelsSection_default["modelField"]);
    }
    if (node.type === "array") return codesField(root, path, node);
    if (node.type === "object") {
      return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("details", { className: ModelsSection_default["retryFold"], open: openFolds.has(key), children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("summary", { className: ModelsSection_default["customizedSummary"], children: label(key) }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: ModelsSection_default["retryBackoff"], children: fields(root, node, path) })
      ] }, key);
    }
    return null;
  });
  const labelId = `${props.failureId}-label`;
  const hint = mode === void 0 ? void 0 : MODE_HINTS.get(mode);
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: ModelsSection_default["field"], role: "group", "aria-labelledby": labelId, children: [
    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { id: labelId, className: ModelsSection_default["fieldLabel"], children: t("retryPolicy") }),
    /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
      "select",
      {
        className: `${ModelsSection_default["input"]} ${ModelsSection_default["selectInput"]}`,
        value: mode ?? "",
        "aria-labelledby": labelId,
        "aria-describedby": failure !== void 0 && failure.path === void 0 ? props.failureId : void 0,
        disabled,
        onChange: (event) => {
          const next = defaults.branch(event.target.value);
          setTexts({});
          if (next === void 0) {
            props.onChange(void 0);
            return;
          }
          const declared = new Set(fieldsOf(next).map(([key]) => key));
          const kept = Object.fromEntries(Object.entries(current).filter(([key]) => declared.has(key)));
          props.onChange({ ...kept, mode: event.target.value });
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("option", { value: "", children: t("retryModeDefault").replace("{mode}", () => label(defaults.mode)) }),
          defaults.modes.map((value) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("option", { value, children: label(value) }, value))
        ]
      }
    ),
    hint === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: ModelsSection_default["advancedHint"], children: t(hint) }),
    branch === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: ModelsSection_default["retryBody"], children: fields(branch, branch, []) }),
    failure === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { id: props.failureId, className: ModelsSection_default["error"], children: failure.message })
  ] });
}

// src/client/native/schema-operations.ts
function createSettingsSchemaOperations(service) {
  return {
    rehydrate: (serialized) => service.rehydrate(serialized),
    validate: (schema, draft) => service.validate(schema, draft),
    nodeAtPath: (root, path) => service.nodeAtPath(root, path),
    getPath: (value, path) => service.getPath(value, path),
    hasPath: (value, path) => service.hasPath(value, path),
    setPath: (root, path, value) => service.setPath(root, path, value),
    deletePath: (root, path) => service.deletePath(root, path)
  };
}

// src/client/native/locales.ts
var en = {
  nav: "Models",
  deepSeekAccount: "DeepSeek Account",
  title: "Models",
  intro: "Enter your API keys to use models from the following providers.",
  edit: "Edit",
  editProvider: "Edit {provider}",
  remove: "Delete",
  removeProvider: "Delete {provider}",
  deleteTitle: "Delete {provider}?",
  deleteDescription: "Deleting {provider} removes its configuration. Any credential it uses is managed elsewhere and will be kept.",
  deleteDescriptionWithCredential: "Deleting {provider} removes its configuration and stored API key.",
  deleteConfirm: "Delete {provider}",
  deleting: "Deleting {provider}\u2026",
  add: "Add model provider",
  addMode: "How to add",
  addCatalog: "Third-party model provider",
  addCustom: "Custom model API",
  addCatalogHint: "Pick OpenAI, Anthropic, Kimi, or another provider from the built-in catalog and enter its API key.",
  addCustomHint: "Connect a relay, a self-hosted server, or any other OpenAI-, Anthropic-, or Gemini-compatible endpoint by its base URL, protocol, and models.",
  addCatalogExhausted: "Every catalog provider is already configured.",
  addCustomUnavailable: "No API protocol is available to declare.",
  provider: "Provider",
  close: "Close",
  cancel: "Cancel",
  apply: "Apply",
  applying: "Applying\u2026",
  savedProvider: "Saved {provider}.",
  credentialConfigured: "API key configured",
  credentialMissing: "API key missing",
  accountSignedIn: "Signed in",
  readOnly: "The settings document is read-only in this deployment.",
  loadFailed: "Loading the provider directory failed",
  conflict: "Someone else changed these settings while this card was open. Close it and reopen to edit the current values.",
  modelsGuide: "Model configuration guide",
  modelsGuideUrl: "https://deepseek-harness.github.io/deepseek-harness/en/guide/providers",
  retry: "Retry",
  keyInput: "API key",
  keyReveal: "Show secret",
  keyHide: "Hide secret",
  keyPlaceholder: "Enter your API key",
  keyReplacementPlaceholder: "Enter a new API key",
  keyReplace: "Replace API key",
  keyClear: "Clear API key",
  keyPlaceholderFallback: "Leave blank to use env as auth ({hint})",
  keyRemovePending: "Apply to clear the saved API key and use environment authentication.",
  keyRemoveApplied: "Key cleared. Apply again to finish settings; this deletion cannot be undone.",
  keyFallbackMissing: "Env var not detected. Enter an API key, or configure {hint} in your env.",
  keyFallbackDetected: "Env var detected. ({hint})",
  keyFallbackDetectedHidden: "Env var detected.",
  keyFallbackUnchecked: "Environment credential status has not been confirmed.",
  keyHelp: "Saved credentials are used first. Environment fallbacks shown here, in order: {env}. Sources are launch environment, $cwd/.env, then $DSH_HOME/.env.",
  authHelp: "Authentication details",
  customized: "Advanced settings",
  baseUrl: "Base URL",
  baseUrlDefault: "No default endpoint",
  baseUrlEnvironment: "Provider endpoint configuration: {env}",
  baseUrlConfigured: "Provider-configured endpoint",
  baseUrlPlaceholder: "{url}",
  deepSeekBaseUrl: "https://api.deepseek.com/anthropic (Default to use DEEPSEEK_BASE_URL)",
  deepSeekEndpointHint: "Use an API endpoint compatible with Anthropic Messages.",
  retryPolicy: "Retry policy",
  retryModeDefault: "Default ({mode})",
  retryModeNormal: "Transient errors",
  retryModeAlways: "All errors",
  retryAlwaysHint: "Failed requests retry until they succeed or the turn is stopped.",
  retryMaxRetries: "Max retries",
  retryCodes: "Error codes",
  retryCodeEmptyResponse: "Empty response",
  retryCodeInvalidToolArguments: "Invalid tool arguments",
  retryCodeRateLimit: "Rate limited",
  retryCodeServer: "Server error",
  retryCodeTimeout: "Timeout",
  retryCodeTransport: "Network error",
  retryCodeStreamClosed: "Stream closed early",
  retryCodeMalformedResponse: "Malformed response",
  retryCodeQuota: "Quota exceeded",
  retryCodeCustom: "Custom error code",
  retryCodeAdd: "Add",
  retryInitialDelay: "Initial delay (ms)",
  retryMaxDelay: "Max delay (ms)",
  retryJitter: "Jitter ratio",
  retryBackoff: "Backoff",
  retryValueNumber: "Enter a number.",
  retryValueInteger: "Enter a whole number.",
  retryValuePositive: "Must be greater than 0.",
  retryValueMin: "Must be at least {min}.",
  retryValueMax: "Must be at most {max}.",
  retryCodesInvalid: "Error codes must be non-empty text.",
  retryCodesDuplicate: "Each error code may appear once.",
  retryDelayOrder: "Initial delay cannot exceed max delay.",
  models: "Models",
  modelsInherited: "Using every model in the built-in catalog. After you pick or add models, only the listed ones are offered.",
  modelsCustomized: "Customized",
  resetModels: "Restore defaults",
  model: "Model",
  modelId: "Model ID",
  modelName: "Display name",
  modelNamePlaceholder: "Uses the model ID when empty",
  contextWindow: "Context window",
  contextWindowPlaceholder: "Uses the provider default",
  maxTokens: "Max output tokens",
  maxTokensPlaceholder: "Uses the provider default",
  modelAdvanced: "Model options",
  modelInputTypes: "Input types",
  modelInputText: "Text",
  modelInputImage: "Image",
  modelReasoning: "Reasoning levels",
  modelReasoningLevel: "Level",
  modelReasoningValue: "API value",
  modelReasoningHelp: "About reasoning levels",
  modelReasoningHelpText: "The API value is sent in the request's reasoning-effort field, such as OpenAI's reasoning_effort. It defaults to the level name; where the model provider's API documentation specifies a different value, follow it. Add Off only for a model that can turn reasoning off; it needs no value, and a value already written in the configuration is kept and sent.",
  modelReasoningNeedsLevel: "Add at least one level besides Off, or turn reasoning levels off.",
  modelReasoningValueRequired: "Every level besides Off needs an API value, and no value can be empty.",
  modelReasoningLevelsOnly: "This API protocol accepts only the minimal, low, medium, high, and xhigh levels, each with its level name as the API value. Change or remove the other levels.",
  modelReasoningAdd: "Add level",
  modelReasoningRemove: "Delete level",
  modelReasoningOffValuePlaceholder: "Turns reasoning off",
  addModel: "Add model",
  removeModel: "Delete model",
  modelsEmpty: "No models will be shown in the selector. Unlisted IDs can still be sent directly.",
  keyBlank: "Enter the API key, or leave the field empty to keep the stored one.",
  keyBlankNew: "Enter the API key, or leave the field empty if this provider authenticates another way.",
  keyIllegalCharacters: "This API key is not in a valid format. Please check it.",
  modelIdRequired: "Model ID is required.",
  modelIdDuplicate: "Model ID must be unique.",
  modelNameInvalid: "Display name cannot be empty.",
  modelContextInvalid: "Context window must be a positive count, like 131072, 256K, or 1M.",
  modelMaxTokensInvalid: "Max output tokens must be a positive count, like 8192, 64K, or 1M.",
  advancedHint: "Other fields live in cordis.patch.yml; edit that section directly.",
  modelCapacityInvalid: "A capacity must be a number, optionally suffixed K or M.",
  modelDuplicate: "Each model ID may appear once.",
  fetchModels: "Fetch available models",
  fetching: "Asking the provider\u2026",
  fetchNeedsBaseUrl: "Enter the base URL first, then fetch.",
  fetchEmpty: "The provider listed no models. Add them by hand.",
  fetchTitle: "Choose models",
  fetchDescription: "These are the models this provider has available. Checked models make up the list.",
  fetchSearch: "Search models",
  fetchNoMatches: "No matching models.",
  fetchSelectAll: "Select all",
  fetchDeselectAll: "Deselect all",
  fetchAdopt: "Update list",
  fetchKeepOne: "Keep at least one model checked.",
  customTag: "Custom",
  customRoute: "Provider ID",
  customRouteHint: "Lowercase identifier, starting with a letter, that uniquely names this provider in requests and as its credential name.",
  customRouteInvalid: "Start with a lowercase letter; then lowercase letters, digits, and dashes.",
  customRouteTaken: "A provider already uses this ID.",
  customDisplayName: "Display name",
  customApi: "API protocol",
  customApiUnset: "Not selected",
  protocolOpenAiCompletions: "OpenAI Chat Completions",
  protocolOpenAiResponses: "OpenAI Responses",
  protocolAnthropicMessages: "Anthropic Messages",
  protocolGemini: "Gemini API",
  customNeedsBaseUrl: "A custom provider needs a base URL.",
  customBaseUrlInvalid: "Enter a valid HTTP or HTTPS URL.",
  customNeedsModels: "A custom provider needs at least one model.",
  customBaseUrlPlaceholder: "https://gateway.example/v1",
  customAnthropicBaseUrlPlaceholder: "https://gateway.example",
  customGeminiBaseUrlPlaceholder: "https://gateway.example/v1beta",
  settingsPathUnresolvable: "unresolvable settings path",
  create: "Create provider",
  creating: "Creating\u2026",
  welcomeTitle: "Preview Notice",
  welcomeBody: "DeepSeek Harness 0.2 is still in preview, and many areas need continued improvement and refinement. We welcome feedback and suggestions from all developers and users. The new desktop app now targets a broad range of users, while developer-related advanced features can be enabled in the settings. DeepSeek Harness\u2019s product features and plugin APIs are expected to continue rapid iteration and evolution, and will gradually stabilize over time.\n\nWe look forward to exploring the limits of intelligence together with users and developers around the world, building on open-source, reusable, and composable infrastructure. We welcome everyone to bring their ideas to life with DeepSeek Harness and participate in the community to enrich the plugin ecosystem.",
  welcomeContinue: "Continue",
  welcomeError: "The acknowledgement could not be saved. Please try again.",
  onboardingTitle: "Add an API key to get started",
  onboardingDescription: "Configure the official DeepSeek provider to start building.",
  onboardingLater: "Configure later",
  onboardingSave: "Save and continue",
  onboardingSaving: "Saving\u2026",
  keyRequired: "Enter an API key to continue."
};
var zh = {
  nav: "\u6A21\u578B",
  deepSeekAccount: "DeepSeek \u8D26\u53F7",
  title: "\u6A21\u578B",
  intro: "\u586B\u5165\u5404\u63D0\u4F9B\u5546\u7684 API \u5BC6\u94A5\u5373\u53EF\u4F7F\u7528\u5176\u6A21\u578B\u3002",
  edit: "\u7F16\u8F91",
  editProvider: "\u7F16\u8F91 {provider}",
  remove: "\u5220\u9664",
  removeProvider: "\u5220\u9664 {provider}",
  deleteTitle: "\u5220\u9664 {provider}\uFF1F",
  deleteDescription: "\u5220\u9664 {provider} \u4F1A\u79FB\u9664\u5176\u914D\u7F6E\uFF1B\u5176\u4F7F\u7528\u7684\u51ED\u8BC1\uFF08\u5982\u6709\uFF09\u7531\u5176\u4ED6\u4F4D\u7F6E\u7BA1\u7406\uFF0C\u5C06\u4F1A\u4FDD\u7559\u3002",
  deleteDescriptionWithCredential: "\u5220\u9664 {provider} \u4F1A\u79FB\u9664\u5176\u914D\u7F6E\u548C\u5B58\u50A8\u7684 API \u5BC6\u94A5\u3002",
  deleteConfirm: "\u5220\u9664 {provider}",
  deleting: "\u6B63\u5728\u5220\u9664 {provider}\u2026",
  add: "\u6DFB\u52A0\u6A21\u578B\u63D0\u4F9B\u5546",
  addMode: "\u6DFB\u52A0\u65B9\u5F0F",
  addCatalog: "\u7B2C\u4E09\u65B9\u6A21\u578B\u63D0\u4F9B\u5546",
  addCustom: "\u81EA\u5B9A\u4E49\u6A21\u578B API",
  addCatalogHint: "\u4ECE\u5185\u7F6E\u76EE\u5F55\u4E2D\u9009\u62E9 OpenAI\u3001Anthropic\u3001Kimi \u7B49\u63D0\u4F9B\u5546\uFF0C\u586B\u5165\u5176 API \u5BC6\u94A5\u5373\u53EF\u4F7F\u7528\u3002",
  addCustomHint: "\u8FDE\u63A5\u4E2D\u8F6C\u7AD9\u3001\u81EA\u90E8\u7F72\u670D\u52A1\u6216\u5176\u4ED6\u517C\u5BB9 OpenAI / Anthropic / Gemini \u534F\u8BAE\u7684\u63A5\u53E3\uFF0C\u9700\u586B\u5199 API \u5730\u5740\u3001\u534F\u8BAE\u548C\u6A21\u578B\u3002",
  addCatalogExhausted: "\u76EE\u5F55\u4E2D\u7684\u63D0\u4F9B\u5546\u90FD\u5DF2\u6DFB\u52A0\u3002",
  addCustomUnavailable: "\u6CA1\u6709\u53EF\u7528\u7684 API \u534F\u8BAE\u3002",
  provider: "\u63D0\u4F9B\u5546",
  close: "\u5173\u95ED",
  cancel: "\u53D6\u6D88",
  apply: "\u4FDD\u5B58",
  applying: "\u4FDD\u5B58\u4E2D\u2026",
  savedProvider: "\u5DF2\u4FDD\u5B58 {provider}\u3002",
  credentialConfigured: "API \u5BC6\u94A5\u5DF2\u914D\u7F6E",
  credentialMissing: "\u672A\u914D\u7F6E API \u5BC6\u94A5",
  accountSignedIn: "\u5DF2\u767B\u5F55",
  readOnly: "\u5F53\u524D\u90E8\u7F72\u7684\u8BBE\u7F6E\u6587\u6863\u4E3A\u53EA\u8BFB\u3002",
  loadFailed: "\u52A0\u8F7D\u63D0\u4F9B\u5546\u76EE\u5F55\u5931\u8D25",
  conflict: "\u8FD9\u5F20\u5361\u7247\u6253\u5F00\u671F\u95F4\uFF0C\u8FD9\u4E9B\u8BBE\u7F6E\u5DF2\u88AB\u5176\u4ED6\u5730\u65B9\u6539\u52A8\u3002\u8BF7\u5173\u95ED\u540E\u91CD\u65B0\u6253\u5F00\uFF0C\u5728\u5F53\u524D\u503C\u4E0A\u7F16\u8F91\u3002",
  modelsGuide: "\u6A21\u578B\u914D\u7F6E\u6307\u5357",
  modelsGuideUrl: "https://deepseek-harness.github.io/deepseek-harness/guide/providers",
  retry: "\u91CD\u8BD5",
  keyInput: "API \u5BC6\u94A5",
  keyReveal: "\u663E\u793A\u5BC6\u94A5",
  keyHide: "\u9690\u85CF\u5BC6\u94A5",
  keyPlaceholder: "\u8F93\u5165 API \u5BC6\u94A5",
  keyReplacementPlaceholder: "\u8F93\u5165\u65B0\u7684 API \u5BC6\u94A5",
  keyReplace: "\u66F4\u6362 API \u5BC6\u94A5",
  keyClear: "\u6E05\u9664 API \u5BC6\u94A5",
  keyPlaceholderFallback: "\u7559\u7A7A\u4F7F\u7528\u73AF\u5883\u8BA4\u8BC1\uFF08{hint}\uFF09",
  keyRemovePending: "\u4FDD\u5B58\u4EE5\u6E05\u9664\u5DF2\u4FDD\u5B58\u7684 API \u5BC6\u94A5\uFF0C\u5E76\u6539\u7528\u73AF\u5883\u8BA4\u8BC1\u3002",
  keyRemoveApplied: "\u5BC6\u94A5\u5DF2\u6E05\u9664\uFF0C\u8BF7\u91CD\u8BD5\u4FDD\u5B58\u4EE5\u5B8C\u6210\u914D\u7F6E\u66F4\u65B0\uFF1B\u6B64\u5220\u9664\u65E0\u6CD5\u64A4\u9500",
  keyFallbackMissing: "\u672A\u68C0\u6D4B\u5230\u73AF\u5883\u53D8\u91CF\u3002\u8BF7\u586B\u5199 API \u5BC6\u94A5\uFF0C\u6216\u8BBE\u7F6E\u73AF\u5883\u53D8\u91CF {hint}\u3002",
  keyFallbackDetected: "\u5DF2\u68C0\u6D4B\u5230\u73AF\u5883\u53D8\u91CF\uFF08{hint}\uFF09",
  keyFallbackDetectedHidden: "\u5DF2\u68C0\u6D4B\u5230\u73AF\u5883\u53D8\u91CF",
  keyFallbackUnchecked: "\u73AF\u5883\u51ED\u636E\u72B6\u6001\u5C1A\u672A\u786E\u8BA4",
  keyHelp: "\u4F18\u5148\u4F7F\u7528\u5DF2\u4FDD\u5B58\u7684\u51ED\u636E\u3002\u6B64\u5904\u663E\u793A\u7684\u73AF\u5883\u540E\u5907\u6309\u4EE5\u4E0B\u987A\u5E8F\u6392\u5217\uFF1A{env}\u3002\u6765\u6E90\u4F9D\u6B21\u4E3A\u542F\u52A8\u73AF\u5883\u3001$cwd/.env\u3001$DSH_HOME/.env\u3002",
  authHelp: "\u8BA4\u8BC1\u8BF4\u660E",
  customized: "\u9AD8\u7EA7\u8BBE\u7F6E",
  baseUrl: "API \u5730\u5740",
  baseUrlDefault: "\u6CA1\u6709\u9ED8\u8BA4\u5730\u5740",
  baseUrlEnvironment: "\u63D0\u4F9B\u65B9\u5730\u5740\u914D\u7F6E\uFF1A{env}",
  baseUrlConfigured: "\u7531\u63D0\u4F9B\u65B9\u914D\u7F6E\u5730\u5740",
  baseUrlPlaceholder: "{url}",
  deepSeekBaseUrl: "https://api.deepseek.com/anthropic\uFF08\u9ED8\u8BA4\u4F7F\u7528\u73AF\u5883 DEEPSEEK_BASE_URL\uFF09",
  deepSeekEndpointHint: "\u8BF7\u586B\u5199\u517C\u5BB9 Anthropic Messages \u534F\u8BAE\u7684 API \u5730\u5740\u3002",
  retryPolicy: "\u91CD\u8BD5\u7B56\u7565",
  retryModeDefault: "\u9ED8\u8BA4\uFF08{mode}\uFF09",
  retryModeNormal: "\u4EC5\u4E34\u65F6\u9519\u8BEF",
  retryModeAlways: "\u6240\u6709\u9519\u8BEF",
  retryAlwaysHint: "\u5931\u8D25\u7684\u8BF7\u6C42\u4F1A\u6301\u7EED\u91CD\u8BD5\uFF0C\u76F4\u5230\u6210\u529F\u6216\u672C\u8F6E\u88AB\u505C\u6B62\u3002",
  retryMaxRetries: "\u6700\u5927\u91CD\u8BD5\u6B21\u6570",
  retryCodes: "\u9519\u8BEF\u7801",
  retryCodeEmptyResponse: "\u7A7A\u54CD\u5E94",
  retryCodeInvalidToolArguments: "\u5DE5\u5177\u53C2\u6570\u65E0\u6548",
  retryCodeRateLimit: "\u8BF7\u6C42\u9650\u6D41",
  retryCodeServer: "\u670D\u52A1\u5668\u9519\u8BEF",
  retryCodeTimeout: "\u8D85\u65F6",
  retryCodeTransport: "\u7F51\u7EDC\u9519\u8BEF",
  retryCodeStreamClosed: "\u6D41\u63D0\u524D\u7ED3\u675F",
  retryCodeMalformedResponse: "\u54CD\u5E94\u683C\u5F0F\u9519\u8BEF",
  retryCodeQuota: "\u914D\u989D\u5DF2\u7528\u5C3D",
  retryCodeCustom: "\u81EA\u5B9A\u4E49\u9519\u8BEF\u7801",
  retryCodeAdd: "\u6DFB\u52A0",
  retryInitialDelay: "\u521D\u59CB\u5EF6\u8FDF (ms)",
  retryMaxDelay: "\u6700\u5927\u5EF6\u8FDF (ms)",
  retryJitter: "\u6296\u52A8\u6BD4\u4F8B",
  retryBackoff: "\u9000\u907F",
  retryValueNumber: "\u8BF7\u8F93\u5165\u6570\u5B57\u3002",
  retryValueInteger: "\u8BF7\u8F93\u5165\u6574\u6570\u3002",
  retryValuePositive: "\u5FC5\u987B\u5927\u4E8E 0\u3002",
  retryValueMin: "\u4E0D\u80FD\u5C0F\u4E8E {min}\u3002",
  retryValueMax: "\u4E0D\u80FD\u5927\u4E8E {max}\u3002",
  retryCodesInvalid: "\u9519\u8BEF\u7801\u5FC5\u987B\u662F\u975E\u7A7A\u6587\u672C\u3002",
  retryCodesDuplicate: "\u6BCF\u4E2A\u9519\u8BEF\u7801\u53EA\u80FD\u51FA\u73B0\u4E00\u6B21\u3002",
  retryDelayOrder: "\u521D\u59CB\u5EF6\u8FDF\u4E0D\u80FD\u5927\u4E8E\u6700\u5927\u5EF6\u8FDF\u3002",
  models: "\u6A21\u578B",
  modelsInherited: "\u6B63\u5728\u4F7F\u7528\u5185\u7F6E\u76EE\u5F55\u7684\u5168\u90E8\u6A21\u578B\uFF1B\u6311\u9009\u6216\u6DFB\u52A0\u6A21\u578B\u540E\uFF0C\u53EA\u63D0\u4F9B\u5217\u8868\u4E2D\u7684\u6A21\u578B",
  modelsCustomized: "\u5DF2\u81EA\u5B9A\u4E49",
  resetModels: "\u6062\u590D\u9ED8\u8BA4",
  model: "\u6A21\u578B",
  modelId: "\u6A21\u578B ID",
  modelName: "\u663E\u793A\u540D\u79F0",
  modelNamePlaceholder: "\u7559\u7A7A\u65F6\u4F7F\u7528\u6A21\u578B ID",
  contextWindow: "\u4E0A\u4E0B\u6587\u7A97\u53E3",
  contextWindowPlaceholder: "\u4F7F\u7528\u63D0\u4F9B\u5546\u9ED8\u8BA4\u503C",
  maxTokens: "\u6700\u5927\u8F93\u51FA token \u6570",
  maxTokensPlaceholder: "\u4F7F\u7528\u63D0\u4F9B\u5546\u9ED8\u8BA4\u503C",
  modelAdvanced: "\u6A21\u578B\u9009\u9879",
  modelInputTypes: "\u8F93\u5165\u7C7B\u578B",
  modelInputText: "\u6587\u672C",
  modelInputImage: "\u56FE\u7247",
  modelReasoning: "\u63A8\u7406\u7B49\u7EA7",
  modelReasoningLevel: "\u6863\u4F4D",
  modelReasoningValue: "API \u53C2\u6570\u503C",
  modelReasoningHelp: "\u63A8\u7406\u7B49\u7EA7\u8BF4\u660E",
  modelReasoningHelpText: "API \u53C2\u6570\u503C\u4F1A\u5199\u5165\u8BF7\u6C42\u7684\u63A8\u7406\u5F3A\u5EA6\u5B57\u6BB5\uFF08\u5982 OpenAI \u7684 reasoning_effort\uFF09\uFF0C\u9ED8\u8BA4\u4E0E\u6863\u4F4D\u540D\u76F8\u540C\uFF1B\u5982\u6709\u4E0D\u540C\uFF0C\u4EE5\u6A21\u578B\u63D0\u4F9B\u5546\u7684 API \u6587\u6863\u4E3A\u51C6\u3002\u53EA\u6709\u6A21\u578B\u652F\u6301\u5173\u95ED\u601D\u8003\u65F6\u624D\u6DFB\u52A0 Off\uFF1B\u5B83\u4E0D\u9700\u8981\u586B\u5199\u53C2\u6570\u503C\uFF0C\u914D\u7F6E\u4E2D\u5DF2\u5199\u5165\u7684\u503C\u4F1A\u4FDD\u7559\u5E76\u53D1\u9001\u3002",
  modelReasoningNeedsLevel: "\u81F3\u5C11\u6DFB\u52A0\u4E00\u4E2A Off \u4EE5\u5916\u7684\u6863\u4F4D\uFF1B\u4E0D\u9700\u8981\u601D\u8003\u8BF7\u5173\u95ED\u63A8\u7406\u7B49\u7EA7\u3002",
  modelReasoningValueRequired: "Off \u4EE5\u5916\u7684\u6863\u4F4D\u90FD\u9700\u8981\u586B\u5199 API \u53C2\u6570\u503C\uFF0C\u4E14\u53C2\u6570\u503C\u4E0D\u80FD\u4E3A\u7A7A\u5B57\u7B26\u4E32\u3002",
  modelReasoningLevelsOnly: "\u6B64 API \u534F\u8BAE\u4EC5\u63A5\u53D7 minimal\u3001low\u3001medium\u3001high \u548C xhigh \u6863\u4F4D\uFF0C\u4E14\u6BCF\u4E2A\u6863\u4F4D\u7684 API \u53C2\u6570\u503C\u987B\u4E0E\u6863\u4F4D\u540D\u79F0\u76F8\u540C\u3002\u8BF7\u4FEE\u6539\u6216\u5220\u9664\u5176\u4ED6\u6863\u4F4D\u3002",
  modelReasoningAdd: "\u6DFB\u52A0\u6863\u4F4D",
  modelReasoningRemove: "\u5220\u9664\u6863\u4F4D",
  modelReasoningOffValuePlaceholder: "\u5173\u95ED\u601D\u8003",
  addModel: "\u6DFB\u52A0\u6A21\u578B",
  removeModel: "\u5220\u9664\u6A21\u578B",
  modelsEmpty: "\u6A21\u578B\u9009\u62E9\u5668\u4E2D\u5C06\u4E0D\u663E\u793A\u4EFB\u4F55\u6A21\u578B\uFF1B\u76EE\u5F55\u5916 ID \u4ECD\u53EF\u76F4\u63A5\u53D1\u9001\u3002",
  keyBlank: "\u8BF7\u8F93\u5165 API \u5BC6\u94A5\uFF1B\u7559\u7A7A\u5219\u4FDD\u6301\u5DF2\u5B58\u50A8\u7684\u5BC6\u94A5\u3002",
  keyBlankNew: "\u8BF7\u8F93\u5165 API \u5BC6\u94A5\uFF1B\u82E5\u8BE5\u63D0\u4F9B\u5546\u4EE5\u5176\u4ED6\u65B9\u5F0F\u9274\u6743\uFF0C\u53EF\u4EE5\u7559\u7A7A\u3002",
  keyIllegalCharacters: "\u8BE5 API \u5BC6\u94A5\u683C\u5F0F\u9519\u8BEF\uFF0C\u8BF7\u68C0\u67E5\u3002",
  modelIdRequired: "\u6A21\u578B ID \u4E0D\u80FD\u4E3A\u7A7A\u3002",
  modelIdDuplicate: "\u6A21\u578B ID \u4E0D\u80FD\u91CD\u590D\u3002",
  modelNameInvalid: "\u663E\u793A\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A\u3002",
  modelContextInvalid: "\u4E0A\u4E0B\u6587\u7A97\u53E3\u5FC5\u987B\u662F\u6B63\u6570\uFF0C\u4F8B\u5982 131072\u3001256K \u6216 1M\u3002",
  modelMaxTokensInvalid: "\u6700\u5927\u8F93\u51FA token \u6570\u5FC5\u987B\u662F\u6B63\u6570\uFF0C\u4F8B\u5982 8192\u300164K \u6216 1M\u3002",
  advancedHint: "\u5176\u4F59\u5B57\u6BB5\u5728 cordis.patch.yml \u4E2D\uFF0C\u8BF7\u76F4\u63A5\u7F16\u8F91\u5BF9\u5E94\u6BB5\u3002",
  modelCapacityInvalid: "\u5BB9\u91CF\u9700\u4E3A\u6570\u5B57\uFF0C\u53EF\u52A0 K \u6216 M \u540E\u7F00\u3002",
  modelDuplicate: "\u6BCF\u4E2A\u6A21\u578B ID \u53EA\u80FD\u51FA\u73B0\u4E00\u6B21\u3002",
  fetchModels: "\u83B7\u53D6\u53EF\u7528\u6A21\u578B",
  fetching: "\u6B63\u5728\u8BE2\u95EE\u63D0\u4F9B\u5546\u2026",
  fetchNeedsBaseUrl: "\u8BF7\u5148\u586B\u5199 API \u5730\u5740\uFF0C\u518D\u83B7\u53D6\u3002",
  fetchEmpty: "\u8BE5\u63D0\u4F9B\u5546\u6CA1\u6709\u5217\u51FA\u4EFB\u4F55\u6A21\u578B\uFF0C\u8BF7\u624B\u52A8\u6DFB\u52A0\u3002",
  fetchTitle: "\u9009\u62E9\u6A21\u578B",
  fetchDescription: "\u4EE5\u4E0B\u662F\u6A21\u578B\u63D0\u4F9B\u5546\u7684\u53EF\u7528\u6A21\u578B\uFF0C\u52FE\u9009\u7684\u6A21\u578B\u5373\u4E3A\u6A21\u578B\u5217\u8868\u3002",
  fetchSearch: "\u641C\u7D22\u6A21\u578B",
  fetchNoMatches: "\u6CA1\u6709\u5339\u914D\u7684\u6A21\u578B\u3002",
  fetchSelectAll: "\u5168\u9009",
  fetchDeselectAll: "\u53D6\u6D88\u5168\u9009",
  fetchAdopt: "\u66F4\u65B0\u5217\u8868",
  fetchKeepOne: "\u8BF7\u81F3\u5C11\u4FDD\u7559\u4E00\u4E2A\u52FE\u9009\u7684\u6A21\u578B\u3002",
  customTag: "\u81EA\u5B9A\u4E49",
  customRoute: "Provider ID",
  customRouteHint: "\u4EE5\u5C0F\u5199\u5B57\u6BCD\u5F00\u5934\u7684\u6807\u8BC6\uFF0C\u5728\u8BF7\u6C42\u4E2D\u552F\u4E00\u6807\u8BC6\u8BE5\u63D0\u4F9B\u5546\uFF0C\u5E76\u7528\u4E8E\u6D3E\u751F\u51ED\u636E\u540D\u3002",
  customRouteInvalid: "\u9700\u4EE5\u5C0F\u5199\u5B57\u6BCD\u5F00\u5934\uFF0C\u4E4B\u540E\u53EF\u7528\u5C0F\u5199\u5B57\u6BCD\u3001\u6570\u5B57\u548C\u77ED\u6A2A\u7EBF\u3002",
  customRouteTaken: "\u5DF2\u6709\u63D0\u4F9B\u5546\u4F7F\u7528\u4E86\u8FD9\u4E2A ID\u3002",
  customDisplayName: "\u663E\u793A\u540D\u79F0",
  customApi: "API \u534F\u8BAE",
  customApiUnset: "\u672A\u9009\u62E9",
  protocolOpenAiCompletions: "OpenAI Chat Completions",
  protocolOpenAiResponses: "OpenAI Responses",
  protocolAnthropicMessages: "Anthropic Messages",
  protocolGemini: "Gemini API",
  customNeedsBaseUrl: "\u81EA\u5B9A\u4E49\u6A21\u578B API \u9700\u8981\u586B\u5199 API \u5730\u5740\u3002",
  customBaseUrlInvalid: "\u8BF7\u8F93\u5165\u6709\u6548\u7684 HTTP \u6216 HTTPS \u5730\u5740\u3002",
  customNeedsModels: "\u81EA\u5B9A\u4E49\u6A21\u578B API \u81F3\u5C11\u9700\u8981\u4E00\u4E2A\u6A21\u578B\u3002",
  customBaseUrlPlaceholder: "https://gateway.example/v1",
  customAnthropicBaseUrlPlaceholder: "https://gateway.example",
  customGeminiBaseUrlPlaceholder: "https://gateway.example/v1beta",
  settingsPathUnresolvable: "\u65E0\u6CD5\u89E3\u6790\u8BBE\u7F6E\u8DEF\u5F84",
  create: "\u521B\u5EFA\u63D0\u4F9B\u5546",
  creating: "\u521B\u5EFA\u4E2D\u2026",
  welcomeTitle: "\u9884\u89C8\u7248\u8BF4\u660E",
  welcomeBody: "DeepSeek Harness \u76EE\u524D\u7684 0.2 \u7248\u672C\u4ECD\u5904\u4E8E\u9884\u89C8\u9636\u6BB5\uFF0C\u8FD8\u6709\u8BB8\u591A\u5730\u65B9\u9700\u8981\u6301\u7EED\u6539\u8FDB\u548C\u6253\u78E8\uFF0C\u5E0C\u671B\u542C\u53D6\u5E7F\u5927\u5F00\u53D1\u8005\u548C\u7528\u6237\u7684\u53CD\u9988\u5EFA\u8BAE\u3002\u73B0\u5728\uFF0C\u65B0\u7684\u684C\u9762\u7AEF\u9762\u5411\u5E7F\u6CDB\u7528\u6237\uFF0C\u5F00\u53D1\u8005\u76F8\u5173\u7684\u8FDB\u9636\u529F\u80FD\u53EF\u5728\u914D\u7F6E\u4E2D\u5F00\u542F\u4F7F\u7528\u3002\u9884\u8BA1 DeepSeek Harness \u7684\u4EA7\u54C1\u529F\u80FD\u4EE5\u53CA\u63D2\u4EF6 API \u90FD\u4F1A\u7EE7\u7EED\u5FEB\u901F\u8FED\u4EE3\u3001\u6301\u7EED\u6F14\u5316\uFF0C\u5E76\u9010\u6E10\u8D8B\u4E8E\u7A33\u5B9A\u3002\n\n\u6211\u4EEC\u671F\u5F85\u4E0E\u5168\u7403\u7528\u6237\u548C\u5F00\u53D1\u8005\u4E00\u8D77\uFF0C\u5728\u5F00\u6E90\u3001\u53EF\u590D\u7528\u3001\u53EF\u7EC4\u5408\u7684\u57FA\u7840\u8BBE\u65BD\u4E4B\u4E0A\uFF0C\u5171\u540C\u63A2\u7D22\u667A\u80FD\u4E0A\u9650\u3002\u6B22\u8FCE\u5927\u5BB6\u7528 DeepSeek Harness \u5C06\u60F3\u6CD5\u53D8\u6210\u73B0\u5B9E\uFF0C\u4E0E\u793E\u533A\u4E00\u8D77\u4E30\u5BCC\u63D2\u4EF6\u751F\u6001\u3002",
  welcomeContinue: "\u7EE7\u7EED",
  welcomeError: "\u6682\u65F6\u65E0\u6CD5\u4FDD\u5B58\u786E\u8BA4\u72B6\u6001\uFF0C\u8BF7\u91CD\u8BD5\u3002",
  onboardingTitle: "\u6DFB\u52A0\u4E00\u4E2A API Key \u5F00\u59CB\u4F7F\u7528",
  onboardingDescription: "\u914D\u7F6E DeepSeek \u5B98\u65B9\u6A21\u578B\uFF0C\u5373\u53EF\u5F00\u59CB\u4F7F\u7528\u3002",
  onboardingLater: "\u7A0D\u540E\u914D\u7F6E",
  onboardingSave: "\u4FDD\u5B58\u5E76\u7EE7\u7EED",
  onboardingSaving: "\u4FDD\u5B58\u4E2D\u2026",
  keyRequired: "\u8BF7\u8F93\u5165 API \u5BC6\u94A5\u540E\u7EE7\u7EED\u3002"
};
var ja = {
  "nav": "\u30E2\u30C7\u30EB",
  "deepSeekAccount": "DeepSeek\u30A2\u30AB\u30A6\u30F3\u30C8",
  "title": "\u30E2\u30C7\u30EB",
  "intro": "\u4EE5\u4E0B\u306E\u30D7\u30ED\u30D0\u30A4\u30C0\u30FC\u306E\u30E2\u30C7\u30EB\u3092\u4F7F\u7528\u3059\u308B\u306B\u306F\u3001API\u30AD\u30FC\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "edit": "\u7DE8\u96C6",
  "editProvider": "{provider}\u3092\u7DE8\u96C6",
  "remove": "\u524A\u9664",
  "removeProvider": "{provider}\u3092\u524A\u9664",
  "deleteTitle": "{provider}\u3092\u524A\u9664\u3057\u307E\u3059\u304B\uFF1F",
  "deleteDescription": "{provider}\u3092\u524A\u9664\u3059\u308B\u3068\u3001\u305D\u306E\u8A2D\u5B9A\u304C\u524A\u9664\u3055\u308C\u307E\u3059\u3002\u4F7F\u7528\u3057\u3066\u3044\u308B\u8A8D\u8A3C\u60C5\u5831\u306F\u5225\u306E\u5834\u6240\u3067\u7BA1\u7406\u3055\u308C\u3066\u3044\u308B\u305F\u3081\u3001\u4FDD\u6301\u3055\u308C\u307E\u3059\u3002",
  "deleteDescriptionWithCredential": "{provider}\u3092\u524A\u9664\u3059\u308B\u3068\u3001\u305D\u306E\u8A2D\u5B9A\u3068\u4FDD\u5B58\u6E08\u307F\u306EAPI\u30AD\u30FC\u304C\u524A\u9664\u3055\u308C\u307E\u3059\u3002",
  "deleteConfirm": "{provider}\u3092\u524A\u9664",
  "deleting": "{provider}\u3092\u524A\u9664\u4E2D\u2026",
  "add": "\u30E2\u30C7\u30EB\u30D7\u30ED\u30D0\u30A4\u30C0\u30FC\u3092\u8FFD\u52A0",
  "addMode": "\u8FFD\u52A0\u65B9\u6CD5",
  "addCatalog": "\u30B5\u30FC\u30C9\u30D1\u30FC\u30C6\u30A3\u306E\u30E2\u30C7\u30EB\u30D7\u30ED\u30D0\u30A4\u30C0\u30FC",
  "addCustom": "\u30AB\u30B9\u30BF\u30E0\u30E2\u30C7\u30EBAPI",
  "addCatalogHint": "\u7D44\u307F\u8FBC\u307F\u30AB\u30BF\u30ED\u30B0\u304B\u3089OpenAI\u3001Anthropic\u3001Kimi\u306A\u3069\u306E\u30D7\u30ED\u30D0\u30A4\u30C0\u30FC\u3092\u9078\u629E\u3057\u3001API\u30AD\u30FC\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "addCustomHint": "\u30D9\u30FC\u30B9URL\u3001\u30D7\u30ED\u30C8\u30B3\u30EB\u3001\u30E2\u30C7\u30EB\u3092\u6307\u5B9A\u3057\u3066\u3001\u30EA\u30EC\u30FC\u3001\u30BB\u30EB\u30D5\u30DB\u30B9\u30C8\u30B5\u30FC\u30D0\u30FC\u3001\u305D\u306E\u4ED6\u306EOpenAI/Anthropic/Gemini\u4E92\u63DB\u30A8\u30F3\u30C9\u30DD\u30A4\u30F3\u30C8\u306B\u63A5\u7D9A\u3057\u307E\u3059\u3002",
  "addCatalogExhausted": "\u30AB\u30BF\u30ED\u30B0\u5185\u306E\u3059\u3079\u3066\u306E\u30D7\u30ED\u30D0\u30A4\u30C0\u30FC\u304C\u8A2D\u5B9A\u6E08\u307F\u3067\u3059\u3002",
  "addCustomUnavailable": "\u5BA3\u8A00\u3067\u304D\u308BAPI\u30D7\u30ED\u30C8\u30B3\u30EB\u304C\u3042\u308A\u307E\u305B\u3093\u3002",
  "provider": "\u30D7\u30ED\u30D0\u30A4\u30C0\u30FC",
  "close": "\u9589\u3058\u308B",
  "cancel": "\u30AD\u30E3\u30F3\u30BB\u30EB",
  "apply": "\u9069\u7528",
  "applying": "\u9069\u7528\u4E2D\u2026",
  "savedProvider": "{provider}\u3092\u4FDD\u5B58\u3057\u307E\u3057\u305F\u3002",
  "credentialConfigured": "API\u30AD\u30FC\u8A2D\u5B9A\u6E08\u307F",
  "credentialMissing": "API\u30AD\u30FC\u672A\u8A2D\u5B9A",
  "accountSignedIn": "\u30ED\u30B0\u30A4\u30F3\u6E08\u307F",
  "readOnly": "\u3053\u306E\u30C7\u30D7\u30ED\u30A4\u3067\u306F\u8A2D\u5B9A\u30C9\u30AD\u30E5\u30E1\u30F3\u30C8\u306F\u8AAD\u307F\u53D6\u308A\u5C02\u7528\u3067\u3059\u3002",
  "loadFailed": "\u30D7\u30ED\u30D0\u30A4\u30C0\u30FC\u30C7\u30A3\u30EC\u30AF\u30C8\u30EA\u306E\u8AAD\u307F\u8FBC\u307F\u306B\u5931\u6557\u3057\u307E\u3057\u305F",
  "conflict": "\u3053\u306E\u30AB\u30FC\u30C9\u3092\u958B\u3044\u3066\u3044\u308B\u9593\u306B\u3001\u4ED6\u306E\u30E6\u30FC\u30B6\u30FC\u304C\u8A2D\u5B9A\u3092\u5909\u66F4\u3057\u307E\u3057\u305F\u3002\u9589\u3058\u3066\u958B\u304D\u76F4\u3057\u3001\u6700\u65B0\u306E\u5024\u3067\u7DE8\u96C6\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "modelsGuide": "\u30E2\u30C7\u30EB\u8A2D\u5B9A\u30AC\u30A4\u30C9",
  "modelsGuideUrl": "https://deepseek-harness.github.io/deepseek-harness/en/guide/providers",
  "retry": "\u518D\u8A66\u884C",
  "keyInput": "API\u30AD\u30FC",
  "keyReveal": "\u30B7\u30FC\u30AF\u30EC\u30C3\u30C8\u3092\u8868\u793A",
  "keyHide": "\u30B7\u30FC\u30AF\u30EC\u30C3\u30C8\u3092\u975E\u8868\u793A",
  "keyPlaceholder": "API\u30AD\u30FC\u3092\u5165\u529B",
  "keyReplacementPlaceholder": "\u65B0\u3057\u3044API\u30AD\u30FC\u3092\u5165\u529B",
  "keyReplace": "API\u30AD\u30FC\u3092\u7F6E\u304D\u63DB\u3048\u308B",
  "keyClear": "API\u30AD\u30FC\u3092\u524A\u9664",
  "keyPlaceholderFallback": "\u7A7A\u6B04\u306E\u307E\u307E\u306B\u3059\u308B\u3068\u74B0\u5883\u5909\u6570\u3092\u8A8D\u8A3C\u306B\u4F7F\u7528\u3057\u307E\u3059 ({hint})",
  "keyRemovePending": "\u9069\u7528\u3059\u308B\u3068\u4FDD\u5B58\u6E08\u307F\u306EAPI\u30AD\u30FC\u3092\u524A\u9664\u3057\u3001\u74B0\u5883\u5909\u6570\u306E\u8A8D\u8A3C\u3092\u4F7F\u7528\u3057\u307E\u3059\u3002",
  "keyRemoveApplied": "\u30AD\u30FC\u306F\u524A\u9664\u6E08\u307F\u3067\u3059\u3002\u518D\u5EA6\u9069\u7528\u3057\u3066\u8A2D\u5B9A\u3092\u66F4\u65B0\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u524A\u9664\u306F\u53D6\u308A\u6D88\u305B\u307E\u305B\u3093\u3002",
  "keyFallbackMissing": "\u74B0\u5883\u5909\u6570\u304C\u691C\u51FA\u3055\u308C\u307E\u305B\u3093\u3002API\u30AD\u30FC\u3092\u5165\u529B\u3059\u308B\u304B\u3001\u74B0\u5883\u5909\u6570\u306B{hint}\u3092\u8A2D\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "keyFallbackDetected": "\u74B0\u5883\u5909\u6570\u3092\u691C\u51FA\u3057\u307E\u3057\u305F\u3002({hint})",
  "keyFallbackDetectedHidden": "\u74B0\u5883\u5909\u6570\u3092\u691C\u51FA\u3057\u307E\u3057\u305F\u3002",
  "keyFallbackUnchecked": "\u74B0\u5883\u5909\u6570\u306E\u8A8D\u8A3C\u60C5\u5831\u306E\u72B6\u614B\u306F\u78BA\u8A8D\u3055\u308C\u3066\u3044\u307E\u305B\u3093\u3002",
  "keyHelp": "\u4FDD\u5B58\u6E08\u307F\u306E\u8A8D\u8A3C\u60C5\u5831\u304C\u512A\u5148\u3055\u308C\u307E\u3059\u3002\u4EE5\u4E0B\u306B\u793A\u3059\u74B0\u5883\u5909\u6570\u306E\u30D5\u30A9\u30FC\u30EB\u30D0\u30C3\u30AF\uFF08\u3053\u306E\u9806\uFF09: {env}\u3002\u53C2\u7167\u5143\u306F\u8D77\u52D5\u74B0\u5883\u3001$cwd/.env\u3001$DSH_HOME/.env\u306E\u9806\u3067\u3059\u3002",
  "authHelp": "\u8A8D\u8A3C\u306E\u8A73\u7D30",
  "customized": "\u8A73\u7D30\u8A2D\u5B9A",
  "baseUrl": "\u30D9\u30FC\u30B9URL",
  "baseUrlDefault": "\u30C7\u30D5\u30A9\u30EB\u30C8\u30A8\u30F3\u30C9\u30DD\u30A4\u30F3\u30C8\u306A\u3057",
  "baseUrlEnvironment": "\u30D7\u30ED\u30D0\u30A4\u30C0\u30FC\u306E\u30A8\u30F3\u30C9\u30DD\u30A4\u30F3\u30C8\u8A2D\u5B9A: {env}",
  "baseUrlConfigured": "\u30D7\u30ED\u30D0\u30A4\u30C0\u30FC\u8A2D\u5B9A\u306E\u30A8\u30F3\u30C9\u30DD\u30A4\u30F3\u30C8",
  "baseUrlPlaceholder": "{url}",
  "deepSeekBaseUrl": "https://api.deepseek.com/anthropic (\u30C7\u30D5\u30A9\u30EB\u30C8\u306FDEEPSEEK_BASE_URL\u3092\u4F7F\u7528)",
  "deepSeekEndpointHint": "Anthropic Messages\u3068\u4E92\u63DB\u6027\u306E\u3042\u308BAPI\u30A8\u30F3\u30C9\u30DD\u30A4\u30F3\u30C8\u3092\u4F7F\u7528\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "retryPolicy": "\u518D\u8A66\u884C\u30DD\u30EA\u30B7\u30FC",
  "retryModeDefault": "\u30C7\u30D5\u30A9\u30EB\u30C8 ({mode})",
  "retryModeNormal": "\u4E00\u6642\u7684\u306A\u30A8\u30E9\u30FC\u306E\u307F",
  "retryModeAlways": "\u3059\u3079\u3066\u306E\u30A8\u30E9\u30FC",
  "retryAlwaysHint": "\u5931\u6557\u3057\u305F\u30EA\u30AF\u30A8\u30B9\u30C8\u306F\u3001\u6210\u529F\u3059\u308B\u304B\u30BF\u30FC\u30F3\u304C\u505C\u6B62\u3055\u308C\u308B\u307E\u3067\u518D\u8A66\u884C\u3055\u308C\u307E\u3059\u3002",
  "retryMaxRetries": "\u6700\u5927\u518D\u8A66\u884C\u56DE\u6570",
  "retryCodes": "\u30A8\u30E9\u30FC\u30B3\u30FC\u30C9",
  "retryCodeEmptyResponse": "\u7A7A\u306E\u30EC\u30B9\u30DD\u30F3\u30B9",
  "retryCodeInvalidToolArguments": "\u7121\u52B9\u306A\u30C4\u30FC\u30EB\u5F15\u6570",
  "retryCodeRateLimit": "\u30EC\u30FC\u30C8\u5236\u9650",
  "retryCodeServer": "\u30B5\u30FC\u30D0\u30FC\u30A8\u30E9\u30FC",
  "retryCodeTimeout": "\u30BF\u30A4\u30E0\u30A2\u30A6\u30C8",
  "retryCodeTransport": "\u30CD\u30C3\u30C8\u30EF\u30FC\u30AF\u30A8\u30E9\u30FC",
  "retryCodeStreamClosed": "\u30B9\u30C8\u30EA\u30FC\u30E0\u306E\u9014\u4E2D\u7D42\u4E86",
  "retryCodeMalformedResponse": "\u4E0D\u6B63\u306A\u30EC\u30B9\u30DD\u30F3\u30B9",
  "retryCodeQuota": "\u30AF\u30A9\u30FC\u30BF\u8D85\u904E",
  "retryCodeCustom": "\u30AB\u30B9\u30BF\u30E0\u30A8\u30E9\u30FC\u30B3\u30FC\u30C9",
  "retryCodeAdd": "\u8FFD\u52A0",
  "retryInitialDelay": "\u521D\u671F\u9045\u5EF6 (ms)",
  "retryMaxDelay": "\u6700\u5927\u9045\u5EF6 (ms)",
  "retryJitter": "\u30B8\u30C3\u30BF\u30FC\u6BD4\u7387",
  "retryBackoff": "\u30D0\u30C3\u30AF\u30AA\u30D5",
  "retryValueNumber": "\u6570\u5024\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "retryValueInteger": "\u6574\u6570\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "retryValuePositive": "0 \u3088\u308A\u5927\u304D\u3044\u5024\u306B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "retryValueMin": "{min} \u4EE5\u4E0A\u306B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "retryValueMax": "{max} \u4EE5\u4E0B\u306B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "retryCodesInvalid": "\u30A8\u30E9\u30FC\u30B3\u30FC\u30C9\u306F\u7A7A\u3067\u306A\u3044\u30C6\u30AD\u30B9\u30C8\u306B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "retryCodesDuplicate": "\u5404\u30A8\u30E9\u30FC\u30B3\u30FC\u30C9\u306F1\u56DE\u306E\u307F\u6307\u5B9A\u3067\u304D\u307E\u3059\u3002",
  "retryDelayOrder": "\u521D\u671F\u9045\u5EF6\u306F\u6700\u5927\u9045\u5EF6\u4EE5\u4E0B\u306B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "models": "\u30E2\u30C7\u30EB",
  "modelsInherited": "\u5185\u8535\u30AB\u30BF\u30ED\u30B0\u306E\u3059\u3079\u3066\u306E\u30E2\u30C7\u30EB\u3092\u4F7F\u7528\u3057\u3066\u3044\u307E\u3059\u3002\u30E2\u30C7\u30EB\u3092\u9078\u629E\u307E\u305F\u306F\u8FFD\u52A0\u3059\u308B\u3068\u3001\u4E00\u89A7\u306E\u30E2\u30C7\u30EB\u3060\u3051\u304C\u63D0\u4F9B\u3055\u308C\u307E\u3059\u3002",
  "modelsCustomized": "\u30AB\u30B9\u30BF\u30DE\u30A4\u30BA\u6E08\u307F",
  "resetModels": "\u30C7\u30D5\u30A9\u30EB\u30C8\u306B\u623B\u3059",
  "model": "\u30E2\u30C7\u30EB",
  "modelId": "\u30E2\u30C7\u30EBID",
  "modelName": "\u8868\u793A\u540D",
  "modelNamePlaceholder": "\u7A7A\u6B04\u306E\u5834\u5408\u306F\u30E2\u30C7\u30EBID\u3092\u4F7F\u7528",
  "contextWindow": "\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8\u30A6\u30A3\u30F3\u30C9\u30A6",
  "contextWindowPlaceholder": "\u30D7\u30ED\u30D0\u30A4\u30C0\u30FC\u306E\u30C7\u30D5\u30A9\u30EB\u30C8\u3092\u4F7F\u7528",
  "maxTokens": "\u6700\u5927\u51FA\u529B\u30C8\u30FC\u30AF\u30F3\u6570",
  "maxTokensPlaceholder": "\u30D7\u30ED\u30D0\u30A4\u30C0\u30FC\u306E\u30C7\u30D5\u30A9\u30EB\u30C8\u3092\u4F7F\u7528",
  "modelAdvanced": "\u30E2\u30C7\u30EB\u30AA\u30D7\u30B7\u30E7\u30F3",
  "modelInputTypes": "\u5165\u529B\u30BF\u30A4\u30D7",
  "modelInputText": "\u30C6\u30AD\u30B9\u30C8",
  "modelInputImage": "\u753B\u50CF",
  "modelReasoning": "\u63A8\u8AD6\u30EC\u30D9\u30EB",
  "modelReasoningLevel": "\u30EC\u30D9\u30EB",
  "modelReasoningValue": "API\u5024",
  "modelReasoningHelp": "\u63A8\u8AD6\u30EC\u30D9\u30EB\u306B\u3064\u3044\u3066",
  "modelReasoningHelpText": "API\u5024\u306F\u30EA\u30AF\u30A8\u30B9\u30C8\u306E\u63A8\u8AD6\u5F37\u5EA6\u30D5\u30A3\u30FC\u30EB\u30C9\uFF08OpenAI\u306Ereasoning_effort\u306A\u3069\uFF09\u3067\u9001\u4FE1\u3055\u308C\u307E\u3059\u3002\u30C7\u30D5\u30A9\u30EB\u30C8\u306F\u30EC\u30D9\u30EB\u540D\u3067\u3059\u3002\u30E2\u30C7\u30EB\u30D7\u30ED\u30D0\u30A4\u30C0\u30FC\u306EAPI\u30C9\u30AD\u30E5\u30E1\u30F3\u30C8\u3067\u5225\u306E\u5024\u304C\u6307\u5B9A\u3055\u308C\u3066\u3044\u308B\u5834\u5408\u306F\u305D\u308C\u306B\u5F93\u3063\u3066\u304F\u3060\u3055\u3044\u3002\u30AA\u30D5\u306F\u3001\u30E2\u30C7\u30EB\u304C\u63A8\u8AD6\u3092\u7121\u52B9\u306B\u3067\u304D\u308B\u5834\u5408\u306B\u306E\u307F\u8FFD\u52A0\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u5024\u306F\u4E0D\u8981\u3067\u3001\u8A2D\u5B9A\u306B\u65E2\u306B\u8A18\u8FF0\u3055\u308C\u3066\u3044\u308B\u5024\u306F\u4FDD\u6301\u3055\u308C\u3001\u9001\u4FE1\u3055\u308C\u307E\u3059\u3002",
  "modelReasoningNeedsLevel": "\u30AA\u30D5\u4EE5\u5916\u306E\u30EC\u30D9\u30EB\u3092\u5C11\u306A\u304F\u3068\u30821\u3064\u8FFD\u52A0\u3059\u308B\u304B\u3001\u63A8\u8AD6\u30EC\u30D9\u30EB\u3092\u7121\u52B9\u306B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "modelReasoningValueRequired": "\u30AA\u30D5\u4EE5\u5916\u306E\u5404\u30EC\u30D9\u30EB\u306B\u306FAPI\u5024\u304C\u5FC5\u8981\u3067\u3001\u7A7A\u306E\u5024\u306F\u4F7F\u7528\u3067\u304D\u307E\u305B\u3093\u3002",
  "modelReasoningLevelsOnly": "\u3053\u306E API \u30D7\u30ED\u30C8\u30B3\u30EB\u3067\u4F7F\u7528\u3067\u304D\u308B\u30EC\u30D9\u30EB\u306F minimal\u3001low\u3001medium\u3001high\u3001xhigh \u306E\u307F\u3067\u3001\u5404\u30EC\u30D9\u30EB\u306E API \u5024\u306F\u30EC\u30D9\u30EB\u540D\u3068\u540C\u3058\u3067\u3042\u308B\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059\u3002\u305D\u306E\u4ED6\u306E\u30EC\u30D9\u30EB\u3092\u5909\u66F4\u307E\u305F\u306F\u524A\u9664\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "modelReasoningAdd": "\u30EC\u30D9\u30EB\u3092\u8FFD\u52A0",
  "modelReasoningRemove": "\u30EC\u30D9\u30EB\u3092\u524A\u9664",
  "modelReasoningOffValuePlaceholder": "\u63A8\u8AD6\u3092\u7121\u52B9\u306B\u3057\u307E\u3059",
  "addModel": "\u30E2\u30C7\u30EB\u3092\u8FFD\u52A0",
  "removeModel": "\u30E2\u30C7\u30EB\u3092\u524A\u9664",
  "modelsEmpty": "\u30BB\u30EC\u30AF\u30BF\u30FC\u306B\u30E2\u30C7\u30EB\u304C\u8868\u793A\u3055\u308C\u307E\u305B\u3093\u3002\u4E00\u89A7\u306B\u306A\u3044ID\u3082\u76F4\u63A5\u9001\u4FE1\u3067\u304D\u307E\u3059\u3002",
  "keyBlank": "API\u30AD\u30FC\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u7A7A\u6B04\u306E\u307E\u307E\u306B\u3059\u308B\u3068\u4FDD\u5B58\u6E08\u307F\u306E\u30AD\u30FC\u304C\u4FDD\u6301\u3055\u308C\u307E\u3059\u3002",
  "keyBlankNew": "API\u30AD\u30FC\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u3053\u306E\u30D7\u30ED\u30D0\u30A4\u30C0\u30FC\u304C\u5225\u306E\u65B9\u6CD5\u3067\u8A8D\u8A3C\u3059\u308B\u5834\u5408\u306F\u7A7A\u6B04\u306E\u307E\u307E\u306B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "keyIllegalCharacters": "\u3053\u306EAPI\u30AD\u30FC\u306F\u6709\u52B9\u306A\u5F62\u5F0F\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "modelIdRequired": "\u30E2\u30C7\u30EBID\u306F\u5FC5\u9808\u3067\u3059\u3002",
  "modelIdDuplicate": "\u30E2\u30C7\u30EBID\u306F\u4E00\u610F\u3067\u3042\u308B\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059\u3002",
  "modelNameInvalid": "\u8868\u793A\u540D\u306F\u7A7A\u306B\u3067\u304D\u307E\u305B\u3093\u3002",
  "modelContextInvalid": "\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8\u30A6\u30A3\u30F3\u30C9\u30A6\u306F\u6B63\u306E\u6570\u5024\uFF08131072\u3001256K\u30011M\u306A\u3069\uFF09\u3067\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "modelMaxTokensInvalid": "\u6700\u5927\u51FA\u529B\u30C8\u30FC\u30AF\u30F3\u6570\u306F\u6B63\u306E\u6570\u5024\uFF088192\u300164K\u30011M\u306A\u3069\uFF09\u3067\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "advancedHint": "\u305D\u306E\u4ED6\u306E\u30D5\u30A3\u30FC\u30EB\u30C9\u306Fcordis.patch.yml\u306B\u3042\u308A\u307E\u3059\u3002\u305D\u306E\u30BB\u30AF\u30B7\u30E7\u30F3\u3092\u76F4\u63A5\u7DE8\u96C6\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "modelCapacityInvalid": "\u5BB9\u91CF\u306F\u6570\u5024\u3067\u6307\u5B9A\u3057\u3001\u672B\u5C3E\u306BK\u307E\u305F\u306FM\u3092\u4ED8\u3051\u3089\u308C\u307E\u3059\u3002",
  "modelDuplicate": "\u5404\u30E2\u30C7\u30EBID\u306F1\u56DE\u306E\u307F\u6307\u5B9A\u3067\u304D\u307E\u3059\u3002",
  "fetchModels": "\u5229\u7528\u53EF\u80FD\u306A\u30E2\u30C7\u30EB\u3092\u53D6\u5F97",
  "fetching": "\u30D7\u30ED\u30D0\u30A4\u30C0\u30FC\u306B\u554F\u3044\u5408\u308F\u305B\u4E2D\u2026",
  "fetchNeedsBaseUrl": "\u5148\u306B\u30D9\u30FC\u30B9URL\u3092\u5165\u529B\u3057\u3066\u304B\u3089\u53D6\u5F97\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "fetchEmpty": "\u30D7\u30ED\u30D0\u30A4\u30C0\u30FC\u306F\u30E2\u30C7\u30EB\u3092\u4E00\u89A7\u8868\u793A\u3057\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u624B\u52D5\u3067\u8FFD\u52A0\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "fetchTitle": "\u30E2\u30C7\u30EB\u3092\u9078\u629E",
  "fetchDescription": "\u3053\u306E\u30D7\u30ED\u30D0\u30A4\u30C0\u30FC\u3067\u5229\u7528\u53EF\u80FD\u306A\u30E2\u30C7\u30EB\u3067\u3059\u3002\u30C1\u30A7\u30C3\u30AF\u3057\u305F\u30E2\u30C7\u30EB\u304C\u4E00\u89A7\u306B\u306A\u308A\u307E\u3059\u3002",
  "fetchSearch": "\u30E2\u30C7\u30EB\u3092\u691C\u7D22",
  "fetchNoMatches": "\u4E00\u81F4\u3059\u308B\u30E2\u30C7\u30EB\u304C\u3042\u308A\u307E\u305B\u3093\u3002",
  "fetchSelectAll": "\u3059\u3079\u3066\u9078\u629E",
  "fetchDeselectAll": "\u3059\u3079\u3066\u89E3\u9664",
  "fetchAdopt": "\u4E00\u89A7\u3092\u66F4\u65B0",
  "fetchKeepOne": "\u5C11\u306A\u304F\u3068\u30821\u3064\u306E\u30E2\u30C7\u30EB\u3092\u30C1\u30A7\u30C3\u30AF\u3057\u305F\u307E\u307E\u306B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "customTag": "\u30AB\u30B9\u30BF\u30E0",
  "customRoute": "\u30D7\u30ED\u30D0\u30A4\u30C0\u30FCID",
  "customRouteHint": "\u30EA\u30AF\u30A8\u30B9\u30C8\u6642\u304A\u3088\u3073\u8A8D\u8A3C\u60C5\u5831\u540D\u3068\u3057\u3066\u3053\u306E\u30D7\u30ED\u30D0\u30A4\u30C0\u30FC\u3092\u4E00\u610F\u306B\u8B58\u5225\u3059\u308B\u3001\u5C0F\u6587\u5B57\u3067\u59CB\u307E\u308B\u5C0F\u6587\u5B57\u306E\u8B58\u5225\u5B50\u3067\u3059\u3002",
  "customRouteInvalid": "\u5C0F\u6587\u5B57\u3067\u59CB\u3081\u3001\u305D\u306E\u5F8C\u306F\u5C0F\u6587\u5B57\u30FB\u6570\u5B57\u30FB\u30CF\u30A4\u30D5\u30F3\u3092\u4F7F\u7528\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "customRouteTaken": "\u3053\u306EID\u306F\u65E2\u306B\u5225\u306E\u30D7\u30ED\u30D0\u30A4\u30C0\u30FC\u3067\u4F7F\u7528\u3055\u308C\u3066\u3044\u307E\u3059\u3002",
  "customDisplayName": "\u8868\u793A\u540D",
  "customApi": "API\u30D7\u30ED\u30C8\u30B3\u30EB",
  "customApiUnset": "\u672A\u9078\u629E",
  "protocolOpenAiCompletions": "OpenAI Chat Completions",
  "protocolOpenAiResponses": "OpenAI Responses",
  "protocolAnthropicMessages": "Anthropic Messages",
  "protocolGemini": "Gemini API",
  "customNeedsBaseUrl": "\u30AB\u30B9\u30BF\u30E0\u30D7\u30ED\u30D0\u30A4\u30C0\u30FC\u306B\u306F\u30D9\u30FC\u30B9URL\u304C\u5FC5\u8981\u3067\u3059\u3002",
  "customBaseUrlInvalid": "\u6709\u52B9\u306AHTTP\u307E\u305F\u306FHTTPS\u306EURL\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "customNeedsModels": "\u30AB\u30B9\u30BF\u30E0\u30D7\u30ED\u30D0\u30A4\u30C0\u30FC\u306B\u306F\u5C11\u306A\u304F\u3068\u30821\u3064\u306E\u30E2\u30C7\u30EB\u304C\u5FC5\u8981\u3067\u3059\u3002",
  "customBaseUrlPlaceholder": "https://gateway.example/v1",
  "customAnthropicBaseUrlPlaceholder": "https://gateway.example",
  "customGeminiBaseUrlPlaceholder": "https://gateway.example/v1beta",
  "settingsPathUnresolvable": "\u89E3\u6C7A\u3067\u304D\u306A\u3044\u8A2D\u5B9A\u30D1\u30B9",
  "create": "\u30D7\u30ED\u30D0\u30A4\u30C0\u30FC\u3092\u4F5C\u6210",
  "creating": "\u4F5C\u6210\u4E2D\u2026",
  "welcomeTitle": "\u30D7\u30EC\u30D3\u30E5\u30FC\u306B\u95A2\u3059\u308B\u304A\u77E5\u3089\u305B",
  "welcomeBody": "DeepSeek Harness 0.2\u306F\u307E\u3060\u30D7\u30EC\u30D3\u30E5\u30FC\u7248\u3067\u3042\u308A\u3001\u591A\u304F\u306E\u9818\u57DF\u3067\u7D99\u7D9A\u7684\u306A\u6539\u5584\u3068\u6D17\u7DF4\u304C\u5FC5\u8981\u3067\u3059\u3002\u958B\u767A\u8005\u3068\u30E6\u30FC\u30B6\u30FC\u306E\u7686\u3055\u307E\u304B\u3089\u306E\u30D5\u30A3\u30FC\u30C9\u30D0\u30C3\u30AF\u3068\u3054\u63D0\u6848\u3092\u6B53\u8FCE\u3057\u307E\u3059\u3002\u65B0\u3057\u3044\u30C7\u30B9\u30AF\u30C8\u30C3\u30D7\u30A2\u30D7\u30EA\u306F\u5E45\u5E83\u3044\u30E6\u30FC\u30B6\u30FC\u3092\u5BFE\u8C61\u3068\u3057\u3066\u3044\u307E\u3059\u304C\u3001\u958B\u767A\u8005\u5411\u3051\u306E\u9AD8\u5EA6\u306A\u6A5F\u80FD\u306F\u8A2D\u5B9A\u3067\u6709\u52B9\u306B\u3067\u304D\u307E\u3059\u3002DeepSeek Harness\u306E\u88FD\u54C1\u6A5F\u80FD\u3068\u30D7\u30E9\u30B0\u30A4\u30F3API\u306F\u4ECA\u5F8C\u3082\u6025\u901F\u306A\u53CD\u5FA9\u3068\u9032\u5316\u3092\u7D9A\u3051\u3001\u5F90\u3005\u306B\u5B89\u5B9A\u3057\u3066\u3044\u304F\u898B\u8FBC\u307F\u3067\u3059\u3002\n\n\u30AA\u30FC\u30D7\u30F3\u30BD\u30FC\u30B9\u3067\u518D\u5229\u7528\u53EF\u80FD\u304B\u3064\u7D44\u307F\u5408\u308F\u305B\u53EF\u80FD\u306A\u30A4\u30F3\u30D5\u30E9\u30B9\u30C8\u30E9\u30AF\u30C1\u30E3\u3092\u57FA\u76E4\u306B\u3001\u4E16\u754C\u4E2D\u306E\u30E6\u30FC\u30B6\u30FC\u3068\u958B\u767A\u8005\u3068\u5171\u306B\u77E5\u80FD\u306E\u9650\u754C\u3092\u63A2\u6C42\u3057\u3066\u3044\u304F\u3053\u3068\u3092\u697D\u3057\u307F\u306B\u3057\u3066\u3044\u307E\u3059\u3002\u7686\u3055\u307E\u304CDeepSeek Harness\u3067\u30A2\u30A4\u30C7\u30A2\u3092\u5F62\u306B\u3057\u3001\u30B3\u30DF\u30E5\u30CB\u30C6\u30A3\u306B\u53C2\u52A0\u3057\u3066\u30D7\u30E9\u30B0\u30A4\u30F3\u30A8\u30B3\u30B7\u30B9\u30C6\u30E0\u3092\u8C4A\u304B\u306B\u3057\u3066\u304F\u3060\u3055\u308B\u3053\u3068\u3092\u6B53\u8FCE\u3057\u307E\u3059\u3002",
  "welcomeContinue": "\u7D9A\u3051\u308B",
  "welcomeError": "\u78BA\u8A8D\u3092\u4FDD\u5B58\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u3082\u3046\u4E00\u5EA6\u304A\u8A66\u3057\u304F\u3060\u3055\u3044\u3002",
  "onboardingTitle": "API\u30AD\u30FC\u3092\u8FFD\u52A0\u3057\u3066\u59CB\u3081\u308B",
  "onboardingDescription": "\u516C\u5F0F\u306EDeepSeek\u30D7\u30ED\u30D0\u30A4\u30C0\u30FC\u3092\u8A2D\u5B9A\u3057\u3066\u958B\u767A\u3092\u59CB\u3081\u307E\u3057\u3087\u3046\u3002",
  "onboardingLater": "\u5F8C\u3067\u8A2D\u5B9A",
  "onboardingSave": "\u4FDD\u5B58\u3057\u3066\u7D9A\u3051\u308B",
  "onboardingSaving": "\u4FDD\u5B58\u4E2D\u2026",
  "keyRequired": "\u7D9A\u3051\u308B\u306B\u306FAPI\u30AD\u30FC\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002"
};
var es = {
  nav: "Modelos",
  deepSeekAccount: "Cuenta DeepSeek",
  title: "Modelos",
  intro: "Ingrese sus claves API para usar modelos de los siguientes proveedores.",
  edit: "Editar",
  editProvider: "Editar {provider}",
  remove: "Eliminar",
  removeProvider: "Eliminar {provider}",
  deleteTitle: "\xBFEliminar {provider}?",
  deleteDescription: "Al eliminar {provider} se elimina su configuraci\xF3n. Cualquier credencial que utilice se administra en otro lugar y se conservar\xE1.",
  deleteDescriptionWithCredential: "Al eliminar {provider} se elimina su configuraci\xF3n y la clave API almacenada.",
  deleteConfirm: "Eliminar {provider}",
  deleting: "Eliminando {provider}\u2026",
  add: "Agregar proveedor de modelo",
  addMode: "como agregar",
  addCatalog: "Proveedor de modelos externo",
  addCustom: "Modelo personalizado API",
  addCatalogHint: "Elija OpenAI, Anthropic, Kimi u otro proveedor del cat\xE1logo integrado e ingrese su clave API.",
  addCustomHint: "Conecte un repetidor, un servidor autohospedado o cualquier otro punto final compatible con OpenAI, Anthropic o Gemini mediante su URL base, protocolo y modelos.",
  addCatalogExhausted: "Cada proveedor de cat\xE1logo ya est\xE1 configurado.",
  addCustomUnavailable: "No hay ning\xFAn protocolo API disponible para declarar.",
  provider: "Proveedor",
  close: "Cerrar",
  cancel: "Cancelar",
  apply: "Aplicar",
  applying: "Aplicando\u2026",
  savedProvider: "Guardado {provider}.",
  credentialConfigured: "Clave API configurada",
  credentialMissing: "Falta la clave API",
  accountSignedIn: "Iniciado sesi\xF3n",
  readOnly: "El documento de configuraci\xF3n es de solo lectura en esta implementaci\xF3n.",
  loadFailed: "Error al cargar el directorio de proveedores",
  conflict: "Alguien m\xE1s cambi\xF3 esta configuraci\xF3n mientras esta tarjeta estaba abierta. Ci\xE9rrelo y vuelva a abrirlo para editar los valores actuales.",
  modelsGuide: "Gu\xEDa de configuraci\xF3n de modelos",
  modelsGuideUrl: "https://deepseek-harness.github.io/deepseek-harness/en/guide/providers",
  retry: "Reintentar",
  keyInput: "Clave de API",
  keyReveal: "Mostrar secreto",
  keyHide: "Ocultar secreto",
  keyPlaceholder: "Ingrese su clave API",
  keyReplacementPlaceholder: "Ingrese una nueva clave API",
  keyReplace: "Reemplazar clave API",
  keyClear: "Borrar clave API",
  keyPlaceholderFallback: "D\xE9jelo en blanco para usar env como autenticaci\xF3n ({hint})",
  keyRemovePending: "Aplique para borrar la clave API guardada y usar la autenticaci\xF3n del entorno.",
  keyRemoveApplied: "Clave borrada. Aplique de nuevo para completar la configuraci\xF3n; no se puede deshacer.",
  keyFallbackMissing: "No se detect\xF3 la variable de entorno. Ingrese una clave API o configure {hint} en su entorno.",
  keyFallbackDetected: "Se detect\xF3 var env. ({hint})",
  keyFallbackDetectedHidden: "Se detect\xF3 var env.",
  keyFallbackUnchecked: "El estado de la credencial ambiental no ha sido confirmado.",
  keyHelp: "Las credenciales guardadas se utilizan primero. Las alternativas de entorno se muestran aqu\xED, en orden: {env}. Las fuentes son el entorno de inicio, $cwd/.env, luego $DSH_HOME/.env.",
  authHelp: "Detalles de autenticaci\xF3n",
  customized: "Configuraci\xF3n avanzada",
  baseUrl: "URL base",
  baseUrlDefault: "Sin punto final predeterminado",
  baseUrlEnvironment: "Configuraci\xF3n del punto final del proveedor: {env}",
  baseUrlConfigured: "Punto final configurado por el proveedor",
  baseUrlPlaceholder: "{url}",
  deepSeekBaseUrl: "https://api.deepseek.com/anthropic (Uso predeterminado DEEPSEEK_BASE_URL)",
  deepSeekEndpointHint: "Utilice un punto final API compatible con Anthropic Messages.",
  retryPolicy: "Pol\xEDtica de reintentos",
  retryModeDefault: "Predeterminado ({mode})",
  retryModeNormal: "Errores transitorios",
  retryModeAlways: "Todos los errores",
  retryAlwaysHint: "Las solicitudes fallidas se reintentan hasta que tienen \xE9xito o se detiene el turno.",
  retryMaxRetries: "Reintentos m\xE1ximos",
  retryCodes: "C\xF3digos de error",
  retryCodeEmptyResponse: "Respuesta vac\xEDa",
  retryCodeInvalidToolArguments: "Argumentos de herramienta no v\xE1lidos",
  retryCodeRateLimit: "L\xEDmite de frecuencia",
  retryCodeServer: "Error del servidor",
  retryCodeTimeout: "Tiempo agotado",
  retryCodeTransport: "Error de red",
  retryCodeStreamClosed: "Flujo cerrado antes de tiempo",
  retryCodeMalformedResponse: "Respuesta mal formada",
  retryCodeQuota: "Cuota agotada",
  retryCodeCustom: "C\xF3digo de error personalizado",
  retryCodeAdd: "A\xF1adir",
  retryInitialDelay: "Retraso inicial (ms)",
  retryMaxDelay: "Retraso m\xE1ximo (ms)",
  retryJitter: "Proporci\xF3n de jitter",
  retryBackoff: "Retroceso",
  retryValueNumber: "Ingrese un n\xFAmero.",
  retryValueInteger: "Ingrese un n\xFAmero entero.",
  retryValuePositive: "Debe ser mayor que 0.",
  retryValueMin: "Debe ser al menos {min}.",
  retryValueMax: "Debe ser como m\xE1ximo {max}.",
  retryCodesInvalid: "Los c\xF3digos de error deben ser texto no vac\xEDo.",
  retryCodesDuplicate: "Cada c\xF3digo de error solo puede aparecer una vez.",
  retryDelayOrder: "El retraso inicial no puede superar el retraso m\xE1ximo.",
  models: "Modelos",
  modelsInherited: "Se usan todos los modelos del cat\xE1logo integrado. Al elegir o a\xF1adir modelos, solo se ofrecen los de la lista.",
  modelsCustomized: "Personalizado",
  resetModels: "Restaurar valores predeterminados",
  model: "modelo",
  modelId: "ID del modelo",
  modelName: "Nombre para mostrar",
  modelNamePlaceholder: "Utiliza el ID del modelo cuando est\xE1 vac\xEDo",
  contextWindow: "ventana contextual",
  contextWindowPlaceholder: "Utiliza el proveedor predeterminado",
  maxTokens: "Fichas de salida m\xE1xima",
  maxTokensPlaceholder: "Utiliza el proveedor predeterminado",
  modelAdvanced: "Opciones de modelo",
  modelInputTypes: "Tipos de entrada",
  modelInputText: "Texto",
  modelInputImage: "Imagen",
  modelReasoning: "Niveles de razonamiento",
  modelReasoningLevel: "Nivel",
  modelReasoningValue: "Valor API",
  modelReasoningHelp: "Acerca de los niveles de razonamiento",
  modelReasoningHelpText: "El valor de la API se env\xEDa en el campo de esfuerzo de razonamiento de la solicitud, como reasoning_effort de OpenAI. De forma predeterminada se usa el nombre del nivel; si la documentaci\xF3n de la API del proveedor del modelo especifica otro valor, \xFAselo. Agregue Desactivado solo si el modelo puede deshabilitar el razonamiento; no necesita un valor, y cualquier valor ya guardado en la configuraci\xF3n se conserva y se env\xEDa.",
  modelReasoningNeedsLevel: "Agregue al menos un nivel adem\xE1s de Desactivado o desactive los niveles de razonamiento.",
  modelReasoningValueRequired: "Cada nivel adem\xE1s de Off necesita un valor API y ning\xFAn valor puede estar vac\xEDo.",
  modelReasoningLevelsOnly: "Este protocolo de API solo acepta los niveles minimal, low, medium, high y xhigh, cada uno con su nombre de nivel como valor de API. Cambie o elimine los dem\xE1s niveles.",
  modelReasoningAdd: "Agregar nivel",
  modelReasoningRemove: "Eliminar nivel",
  modelReasoningOffValuePlaceholder: "Desactiva el razonamiento",
  addModel: "Agregar modelo",
  removeModel: "Eliminar modelo",
  modelsEmpty: "No se mostrar\xE1 ning\xFAn modelo en el selector. Las identificaciones que no figuran en la lista a\xFAn se pueden enviar directamente.",
  keyBlank: "Ingrese la clave API, o deje el campo vac\xEDo para conservar la almacenada.",
  keyBlankNew: "Ingrese la clave API o deje el campo vac\xEDo si este proveedor se autentica de otra manera.",
  keyIllegalCharacters: "Esta clave API no tiene un formato v\xE1lido. Por favor compru\xE9balo.",
  modelIdRequired: "Se requiere identificaci\xF3n del modelo.",
  modelIdDuplicate: "El ID del modelo debe ser \xFAnico.",
  modelNameInvalid: "El nombre para mostrar no puede estar vac\xEDo.",
  modelContextInvalid: "La ventana de contexto debe tener un recuento positivo, como 131072, 256K o 1M.",
  modelMaxTokensInvalid: "Los tokens de salida m\xE1xima deben tener un recuento positivo, como 8192, 64K o 1M.",
  advancedHint: "Otros campos se encuentran en cordis.patch.yml; edite esa secci\xF3n directamente.",
  modelCapacityInvalid: "Una capacidad debe ser un n\xFAmero, opcionalmente con el sufijo K o M.",
  modelDuplicate: "Cada ID de modelo puede aparecer una vez.",
  fetchModels: "Buscar modelos disponibles",
  fetching: "Preguntando al proveedor...",
  fetchNeedsBaseUrl: "Ingrese primero la URL base y luego busque.",
  fetchEmpty: "El proveedor no enumer\xF3 ning\xFAn modelo. Agr\xE9guelos a mano.",
  fetchTitle: "Elige modelos",
  fetchDescription: "Estos son los modelos que tiene disponibles este proveedor. Los modelos comprobados componen la lista.",
  fetchSearch: "Buscar modelos",
  fetchNoMatches: "No hay modelos coincidentes.",
  fetchSelectAll: "Seleccionar todo",
  fetchDeselectAll: "Deseleccionar todo",
  fetchAdopt: "Lista de actualizaci\xF3n",
  fetchKeepOne: "Mantenga al menos un modelo controlado.",
  customTag: "personalizado",
  customRoute: "ID del proveedor",
  customRouteHint: "Identificador en min\xFAscula, que comienza con una letra, que nombra de forma exclusiva a este proveedor en las solicitudes y como su nombre de credencial.",
  customRouteInvalid: "Comience con una letra min\xFAscula; luego letras min\xFAsculas, d\xEDgitos y guiones.",
  customRouteTaken: "Un proveedor ya utiliza esta identificaci\xF3n.",
  customDisplayName: "Nombre para mostrar",
  customApi: "Protocolo API",
  customApiUnset: "No seleccionado",
  protocolOpenAiCompletions: "Finalizaciones del chat OpenAI",
  protocolOpenAiResponses: "Respuestas de OpenAI",
  protocolAnthropicMessages: "Mensajes antr\xF3picos",
  protocolGemini: "Gemini API",
  customNeedsBaseUrl: "Un proveedor personalizado necesita una URL base.",
  customBaseUrlInvalid: "Ingrese una URL HTTP o HTTPS v\xE1lida.",
  customNeedsModels: "Un proveedor personalizado necesita al menos un modelo.",
  customBaseUrlPlaceholder: "https://gateway.example/v1",
  customAnthropicBaseUrlPlaceholder: "https://gateway.example",
  customGeminiBaseUrlPlaceholder: "https://gateway.example/v1beta",
  settingsPathUnresolvable: "ruta de configuraci\xF3n irresoluble",
  create: "Crear proveedor",
  creating: "Creando\u2026",
  welcomeTitle: "Aviso previo",
  welcomeBody: "DeepSeek Harness 0.2 a\xFAn est\xE1 en versi\xF3n preliminar y muchas \xE1reas necesitan mejoras y refinamientos continuos. Agradecemos los comentarios y sugerencias de todos los desarrolladores y usuarios. La nueva aplicaci\xF3n de escritorio ahora est\xE1 dirigida a una amplia gama de usuarios, mientras que las funciones avanzadas relacionadas con los desarrolladores se pueden habilitar en la configuraci\xF3n. Se espera que las caracter\xEDsticas del producto y las API de complementos de DeepSeek Harness contin\xFAen con una r\xE1pida iteraci\xF3n y evoluci\xF3n, y se estabilicen gradualmente con el tiempo.\n\nEsperamos explorar los l\xEDmites de la inteligencia junto con usuarios y desarrolladores de todo el mundo, bas\xE1ndose en una infraestructura de c\xF3digo abierto, reutilizable y componible. Invitamos a todos a dar vida a sus ideas con DeepSeek Harness y participar en la comunidad para enriquecer el ecosistema de complementos.",
  welcomeContinue: "Continuar",
  welcomeError: "El reconocimiento no se pudo guardar. Por favor int\xE9ntalo de nuevo.",
  onboardingTitle: "Agregue una clave API para comenzar",
  onboardingDescription: "Configure el proveedor oficial DeepSeek para comenzar a construir.",
  onboardingLater: "Configurar m\xE1s tarde",
  onboardingSave: "Guardar y continuar",
  onboardingSaving: "Guardando\u2026",
  keyRequired: "Ingrese una clave API para continuar."
};
var fr = {
  nav: "Mod\xE8les",
  deepSeekAccount: "Compte DeepSeek",
  title: "Mod\xE8les",
  intro: "Entrez vos cl\xE9s API pour utiliser les mod\xE8les des fournisseurs suivants.",
  edit: "Modifier",
  editProvider: "Modifier {provider}",
  remove: "Supprimer",
  removeProvider: "Supprimer {provider}",
  deleteTitle: "Supprimer {provider}\xA0?",
  deleteDescription: "La suppression de {provider} supprime sa configuration. Tout identifiant qu'il utilise est g\xE9r\xE9 ailleurs et sera conserv\xE9.",
  deleteDescriptionWithCredential: "La suppression de {provider} supprime sa configuration et la cl\xE9 API stock\xE9e.",
  deleteConfirm: "Supprimer {provider}",
  deleting: "Suppression de {provider}\u2026",
  add: "Ajouter un fournisseur de mod\xE8les",
  addMode: "Comment ajouter",
  addCatalog: "Fournisseur de mod\xE8les tiers",
  addCustom: "Mod\xE8le personnalis\xE9 API",
  addCatalogHint: "Choisissez OpenAI, Anthropic, Kimi ou un autre fournisseur dans le catalogue int\xE9gr\xE9 et entrez sa cl\xE9 API.",
  addCustomHint: "Connectez un relais, un serveur auto-h\xE9berg\xE9 ou tout autre point de terminaison compatible OpenAI, Anthropic ou Gemini par son URL de base, son protocole et ses mod\xE8les.",
  addCatalogExhausted: "Chaque fournisseur de catalogue est d\xE9j\xE0 configur\xE9.",
  addCustomUnavailable: "Aucun protocole API n'est disponible \xE0 d\xE9clarer.",
  provider: "Fournisseur",
  close: "Fermer",
  cancel: "Annuler",
  apply: "Appliquer",
  applying: "Application\u2026",
  savedProvider: "{provider} enregistr\xE9.",
  credentialConfigured: "Cl\xE9 API configur\xE9e",
  credentialMissing: "Cl\xE9 API manquante",
  accountSignedIn: "Connect\xE9",
  readOnly: "Le document de param\xE8tres est en lecture seule dans ce d\xE9ploiement.",
  loadFailed: "Le chargement du r\xE9pertoire du fournisseur a \xE9chou\xE9",
  conflict: "Quelqu'un d'autre a modifi\xE9 ces param\xE8tres alors que cette carte \xE9tait ouverte. Fermez-le et rouvrez-le pour modifier les valeurs actuelles.",
  modelsGuide: "Guide de configuration des mod\xE8les",
  modelsGuideUrl: "https://deepseek-harness.github.io/deepseek-harness/en/guide/providers",
  retry: "R\xE9essayer",
  keyInput: "Cl\xE9 API",
  keyReveal: "Afficher le secret",
  keyHide: "Cacher le secret",
  keyPlaceholder: "Entrez votre cl\xE9 API",
  keyReplacementPlaceholder: "Saisissez une nouvelle cl\xE9 API",
  keyReplace: "Remplacer la cl\xE9 API",
  keyClear: "Effacer la cl\xE9 API",
  keyPlaceholderFallback: "Laissez vide pour utiliser env comme authentification ({hint})",
  keyRemovePending: "Appliquez pour effacer la cl\xE9 API enregistr\xE9e et utiliser l\u2019authentification de l\u2019environnement.",
  keyRemoveApplied: "Cl\xE9 supprim\xE9e. Appliquez \xE0 nouveau pour terminer les param\xE8tres ; la suppression est irr\xE9versible.",
  keyFallbackMissing: "Var d'environnement non d\xE9tect\xE9e. Entrez une cl\xE9 API ou configurez {hint} dans votre environnement.",
  keyFallbackDetected: "Var d'environnement d\xE9tect\xE9e. ({hint})",
  keyFallbackDetectedHidden: "Var d'environnement d\xE9tect\xE9e.",
  keyFallbackUnchecked: "Le statut des qualifications en environnement n\u2019a pas \xE9t\xE9 confirm\xE9.",
  keyHelp: "Les informations d'identification enregistr\xE9es sont utilis\xE9es en premier. Solutions de secours d\u2019environnement affich\xE9es ici, dans l\u2019ordre\xA0: {env}. Les sources sont l'environnement de lancement, $cwd/.env, puis $DSH_HOME/.env.",
  authHelp: "D\xE9tails d'authentification",
  customized: "Param\xE8tres avanc\xE9s",
  baseUrl: "URL de base",
  baseUrlDefault: "Aucun point de terminaison par d\xE9faut",
  baseUrlEnvironment: "Configuration du point de terminaison du fournisseur\xA0: {env}",
  baseUrlConfigured: "Point de terminaison configur\xE9 par le fournisseur",
  baseUrlPlaceholder: "{url}",
  deepSeekBaseUrl: "https://api.deepseek.com/anthropic (par d\xE9faut, DEEPSEEK_BASE_URL est utilis\xE9)",
  deepSeekEndpointHint: "Utilisez un point de terminaison API compatible avec Anthropic Messages.",
  retryPolicy: "Politique de nouvelle tentative",
  retryModeDefault: "Par d\xE9faut ({mode})",
  retryModeNormal: "Erreurs temporaires",
  retryModeAlways: "Toutes les erreurs",
  retryAlwaysHint: "Les requ\xEAtes en \xE9chec sont r\xE9essay\xE9es jusqu'\xE0 ce qu'elles r\xE9ussissent ou que le tour soit arr\xEAt\xE9.",
  retryMaxRetries: "Tentatives max.",
  retryCodes: "Codes d'erreur",
  retryCodeEmptyResponse: "R\xE9ponse vide",
  retryCodeInvalidToolArguments: "Arguments d\u2019outil invalides",
  retryCodeRateLimit: "Limite de d\xE9bit",
  retryCodeServer: "Erreur serveur",
  retryCodeTimeout: "D\xE9lai d\xE9pass\xE9",
  retryCodeTransport: "Erreur r\xE9seau",
  retryCodeStreamClosed: "Flux interrompu",
  retryCodeMalformedResponse: "R\xE9ponse mal form\xE9e",
  retryCodeQuota: "Quota d\xE9pass\xE9",
  retryCodeCustom: "Code d'erreur personnalis\xE9",
  retryCodeAdd: "Ajouter",
  retryInitialDelay: "D\xE9lai initial (ms)",
  retryMaxDelay: "D\xE9lai maximum (ms)",
  retryJitter: "Ratio de gigue",
  retryBackoff: "Temporisation",
  retryValueNumber: "Saisissez un nombre.",
  retryValueInteger: "Saisissez un nombre entier.",
  retryValuePositive: "Doit \xEAtre sup\xE9rieur \xE0 0.",
  retryValueMin: "Doit \xEAtre sup\xE9rieur ou \xE9gal \xE0 {min}.",
  retryValueMax: "Doit \xEAtre inf\xE9rieur ou \xE9gal \xE0 {max}.",
  retryCodesInvalid: "Les codes d'erreur doivent \xEAtre du texte non vide.",
  retryCodesDuplicate: "Chaque code d'erreur ne peut appara\xEEtre qu'une fois.",
  retryDelayOrder: "Le d\xE9lai initial ne peut pas d\xE9passer le d\xE9lai maximum.",
  models: "Mod\xE8les",
  modelsInherited: "Tous les mod\xE8les du catalogue int\xE9gr\xE9 sont utilis\xE9s. Apr\xE8s un choix ou un ajout, seuls les mod\xE8les de la liste sont propos\xE9s.",
  modelsCustomized: "Personnalis\xE9",
  resetModels: "Restaurer les valeurs par d\xE9faut",
  model: "Mod\xE8le",
  modelId: "ID du mod\xE8le",
  modelName: "Nom d'affichage",
  modelNamePlaceholder: "Utilise l'ID du mod\xE8le lorsqu'il est vide",
  contextWindow: "Fen\xEAtre contextuelle",
  contextWindowPlaceholder: "Utilise la valeur par d\xE9faut du fournisseur",
  maxTokens: "Jetons de sortie maximum",
  maxTokensPlaceholder: "Utilise la valeur par d\xE9faut du fournisseur",
  modelAdvanced: "Options de mod\xE8le",
  modelInputTypes: "Types d'entr\xE9e",
  modelInputText: "Texte",
  modelInputImage: "Images",
  modelReasoning: "Niveaux de raisonnement",
  modelReasoningLevel: "Niveau",
  modelReasoningValue: "Valeur API",
  modelReasoningHelp: "\xC0 propos des niveaux de raisonnement",
  modelReasoningHelpText: "La valeur API est envoy\xE9e dans le champ d\u2019effort de raisonnement de la requ\xEAte, comme reasoning_effort chez OpenAI. Par d\xE9faut, elle correspond au nom du niveau ; si la documentation API du fournisseur du mod\xE8le indique une autre valeur, utilisez-la. N\u2019ajoutez D\xE9sactiv\xE9 que si le mod\xE8le peut couper le raisonnement ; il ne n\xE9cessite aucune valeur, et toute valeur d\xE9j\xE0 enregistr\xE9e dans la configuration est conserv\xE9e et envoy\xE9e.",
  modelReasoningNeedsLevel: "Ajoutez au moins un niveau en plus de D\xE9sactiv\xE9 ou d\xE9sactivez les niveaux de raisonnement.",
  modelReasoningValueRequired: "Chaque niveau autre que Off n\xE9cessite une valeur API et aucune valeur ne peut \xEAtre vide.",
  modelReasoningLevelsOnly: "Ce protocole d'API n'accepte que les niveaux minimal, low, medium, high et xhigh, chacun ayant son nom de niveau comme valeur d'API. Modifiez ou supprimez les autres niveaux.",
  modelReasoningAdd: "Ajouter un niveau",
  modelReasoningRemove: "Supprimer le niveau",
  modelReasoningOffValuePlaceholder: "D\xE9sactive le raisonnement",
  addModel: "Ajouter un mod\xE8le",
  removeModel: "Supprimer le mod\xE8le",
  modelsEmpty: "Aucun mod\xE8le ne sera affich\xE9 dans le s\xE9lecteur. Les identifiants non r\xE9pertori\xE9s peuvent toujours \xEAtre envoy\xE9s directement.",
  keyBlank: "Saisissez la cl\xE9 API, ou laissez le champ vide pour conserver celle stock\xE9e.",
  keyBlankNew: "Saisissez la cl\xE9 API ou laissez le champ vide si ce fournisseur s'authentifie d'une autre mani\xE8re.",
  keyIllegalCharacters: "Cette cl\xE9 API n'est pas dans un format valide. Veuillez le v\xE9rifier.",
  modelIdRequired: "L\u2019ID du mod\xE8le est requis.",
  modelIdDuplicate: "L'ID du mod\xE8le doit \xEAtre unique.",
  modelNameInvalid: "Le nom d\u2019affichage ne peut pas \xEAtre vide.",
  modelContextInvalid: "La fen\xEAtre contextuelle doit \xEAtre un nombre positif, comme 131072, 256K ou 1M.",
  modelMaxTokensInvalid: "Le nombre maximum de jetons de sortie doit \xEAtre un nombre positif, comme 8192, 64K ou 1M.",
  advancedHint: "D'autres champs se trouvent dans cordis.patch.yml\xA0; modifiez cette section directement.",
  modelCapacityInvalid: "Une capacit\xE9 doit \xEAtre un nombre, \xE9ventuellement suivi du suffixe K ou M.",
  modelDuplicate: "Chaque ID de mod\xE8le peut appara\xEEtre une fois.",
  fetchModels: "R\xE9cup\xE9rer les mod\xE8les disponibles",
  fetching: "Demander au fournisseur\u2026",
  fetchNeedsBaseUrl: "Entrez d'abord l'URL de base, puis r\xE9cup\xE9rez-la.",
  fetchEmpty: "Le fournisseur n\u2019a r\xE9pertori\xE9 aucun mod\xE8le. Ajoutez-les \xE0 la main.",
  fetchTitle: "Choisir des mod\xE8les",
  fetchDescription: "Ce sont les mod\xE8les disponibles chez ce fournisseur. Les mod\xE8les coch\xE9s constituent la liste.",
  fetchSearch: "Rechercher des mod\xE8les",
  fetchNoMatches: "Aucun mod\xE8le correspondant.",
  fetchSelectAll: "Tout s\xE9lectionner",
  fetchDeselectAll: "Tout d\xE9s\xE9lectionner",
  fetchAdopt: "Mettre \xE0 jour la liste",
  fetchKeepOne: "Gardez au moins un mod\xE8le coch\xE9.",
  customTag: "Personnalis\xE9",
  customRoute: "Identifiant du fournisseur",
  customRouteHint: "Identifiant minuscule, commen\xE7ant par une lettre, qui nomme de mani\xE8re unique ce fournisseur dans les demandes et comme nom d'identification.",
  customRouteInvalid: "Commencez par une lettre minuscule\xA0; puis des lettres minuscules, des chiffres et des tirets.",
  customRouteTaken: "Un fournisseur utilise d\xE9j\xE0 cet identifiant.",
  customDisplayName: "Nom d'affichage",
  customApi: "Protocole API",
  customApiUnset: "Non s\xE9lectionn\xE9",
  protocolOpenAiCompletions: "Ach\xE8vements du chat OpenAI",
  protocolOpenAiResponses: "R\xE9ponses OpenAI",
  protocolAnthropicMessages: "Messages anthropiques",
  protocolGemini: "Gemini API",
  customNeedsBaseUrl: "Un fournisseur personnalis\xE9 a besoin d'une URL de base.",
  customBaseUrlInvalid: "Saisissez une URL HTTP ou HTTPS valide.",
  customNeedsModels: "Un fournisseur personnalis\xE9 a besoin d'au moins un mod\xE8le.",
  customBaseUrlPlaceholder: "https://gateway.example/v1",
  customAnthropicBaseUrlPlaceholder: "https://gateway.example",
  customGeminiBaseUrlPlaceholder: "https://gateway.example/v1beta",
  settingsPathUnresolvable: "chemin des param\xE8tres insolubles",
  create: "Cr\xE9er un fournisseur",
  creating: "Cr\xE9ation\u2026",
  welcomeTitle: "Avis d'aper\xE7u",
  welcomeBody: "DeepSeek Harness 0.2 est toujours en version pr\xE9liminaire et de nombreux domaines n\xE9cessitent une am\xE9lioration et un perfectionnement continus. Nous appr\xE9cions les commentaires et suggestions de tous les d\xE9veloppeurs et utilisateurs. La nouvelle application de bureau cible d\xE9sormais un large \xE9ventail d'utilisateurs, tandis que les fonctionnalit\xE9s avanc\xE9es li\xE9es aux d\xE9veloppeurs peuvent \xEAtre activ\xE9es dans les param\xE8tres. Les fonctionnalit\xE9s du produit et les API de plug-in de DeepSeek Harness devraient poursuivre leurs it\xE9rations et leur \xE9volution rapides, et se stabiliseront progressivement au fil du temps. \n\nNous sommes impatients d'explorer les limites de l'intelligence avec les utilisateurs et les d\xE9veloppeurs du monde entier, en nous appuyant sur une infrastructure open source, r\xE9utilisable et composable. Nous invitons chacun \xE0 donner vie \xE0 ses id\xE9es avec DeepSeek Harness et \xE0 participer \xE0 la communaut\xE9 pour enrichir l'\xE9cosyst\xE8me des plugins.",
  welcomeContinue: "Continuer",
  welcomeError: "L'accus\xE9 de r\xE9ception n'a pas pu \xEAtre enregistr\xE9. Veuillez r\xE9essayer.",
  onboardingTitle: "Ajoutez une cl\xE9 API pour commencer",
  onboardingDescription: "Configurez le fournisseur officiel DeepSeek pour commencer la construction.",
  onboardingLater: "Configurer plus tard",
  onboardingSave: "Enregistrer et continuer",
  onboardingSaving: "Sauvegarde\u2026",
  keyRequired: "Entrez une cl\xE9 API pour continuer."
};
var de = {
  nav: "Modelle",
  deepSeekAccount: "DeepSeek-Konto",
  title: "Modelle",
  intro: "Geben Sie Ihre API-Schl\xFCssel ein, um Modelle der folgenden Anbieter zu verwenden.",
  edit: "Bearbeiten",
  editProvider: "Bearbeiten Sie {provider}",
  remove: "L\xF6schen",
  removeProvider: "L\xF6schen Sie {provider}",
  deleteTitle: "{provider} l\xF6schen?",
  deleteDescription: "Durch das L\xF6schen von {provider} wird seine Konfiguration entfernt. Alle verwendeten Anmeldeinformationen werden an anderer Stelle verwaltet und aufbewahrt.",
  deleteDescriptionWithCredential: "Durch das L\xF6schen von {provider} werden seine Konfiguration und der gespeicherte API-Schl\xFCssel entfernt.",
  deleteConfirm: "L\xF6schen Sie {provider}",
  deleting: "{provider} wird gel\xF6scht\u2026",
  add: "Modellanbieter hinzuf\xFCgen",
  addMode: "So f\xFCgen Sie hinzu",
  addCatalog: "Drittanbieter von Modellen",
  addCustom: "Kundenspezifisches Modell API",
  addCatalogHint: "W\xE4hlen Sie OpenAI, Anthropic, Kimi oder einen anderen Anbieter aus dem integrierten Katalog aus und geben Sie den API-Schl\xFCssel ein.",
  addCustomHint: "Verbinden Sie ein Relay, einen selbst gehosteten Server oder einen anderen OpenAI-, Anthropic- oder Gemini-kompatiblen Endpunkt \xFCber seine Basis-URL, sein Protokoll und seine Modelle.",
  addCatalogExhausted: "Jeder Kataloganbieter ist bereits konfiguriert.",
  addCustomUnavailable: "Es ist kein API-Protokoll zur Deklaration verf\xFCgbar.",
  provider: "Anbieter",
  close: "Schlie\xDFen",
  cancel: "Abbrechen",
  apply: "Anwenden",
  applying: "Wird angewendet\u2026",
  savedProvider: "Gespeichert {provider}.",
  credentialConfigured: "API-Schl\xFCssel konfiguriert",
  credentialMissing: "API-Schl\xFCssel fehlt",
  accountSignedIn: "Angemeldet",
  readOnly: "Das Einstellungsdokument ist in dieser Bereitstellung schreibgesch\xFCtzt.",
  loadFailed: "Das Laden des Anbieterverzeichnisses ist fehlgeschlagen",
  conflict: "Jemand anderes hat diese Einstellungen ge\xE4ndert, w\xE4hrend diese Karte ge\xF6ffnet war. Schlie\xDFen Sie es und \xF6ffnen Sie es erneut, um die aktuellen Werte zu bearbeiten.",
  modelsGuide: "Leitfaden zur Modellkonfiguration",
  modelsGuideUrl: "https://deepseek-harness.github.io/deepseek-harness/en/guide/providers",
  retry: "Erneut versuchen",
  keyInput: "API-Schl\xFCssel",
  keyReveal: "Geheimnis zeigen",
  keyHide: "Geheimnis verbergen",
  keyPlaceholder: "Geben Sie Ihren API-Schl\xFCssel ein",
  keyReplacementPlaceholder: "Geben Sie einen neuen API-Schl\xFCssel ein",
  keyReplace: "API-Schl\xFCssel ersetzen",
  keyClear: "API-Schl\xFCssel l\xF6schen",
  keyPlaceholderFallback: "Lassen Sie das Feld leer, um env als Authentifizierung zu verwenden ({hint})",
  keyRemovePending: "Anwenden, um den gespeicherten API-Schl\xFCssel zu l\xF6schen und die Umgebungsauthentifizierung zu verwenden.",
  keyRemoveApplied: "Schl\xFCssel gel\xF6scht. Erneut anwenden, um die Einstellungen abzuschlie\xDFen; das L\xF6schen ist unwiderruflich.",
  keyFallbackMissing: "Umgebungsvariable nicht erkannt. Geben Sie einen API-Schl\xFCssel ein oder konfigurieren Sie {hint} in Ihrer Umgebung.",
  keyFallbackDetected: "Umgebungsvariable erkannt. ({hint})",
  keyFallbackDetectedHidden: "Umgebungsvariable erkannt.",
  keyFallbackUnchecked: "Der Status der Umweltberechtigung wurde nicht best\xE4tigt.",
  keyHelp: "Gespeicherte Anmeldeinformationen werden zuerst verwendet. Hier werden Umgebungs-Fallbacks in der Reihenfolge angezeigt: {env}. Quellen sind die Startumgebung, $cwd/.env und dann $DSH_HOME/.env.",
  authHelp: "Authentifizierungsdetails",
  customized: "Erweiterte Einstellungen",
  baseUrl: "Basis-URL",
  baseUrlDefault: "Kein Standardendpunkt",
  baseUrlEnvironment: "Konfiguration des Anbieterendpunkts: {env}",
  baseUrlConfigured: "Vom Anbieter konfigurierter Endpunkt",
  baseUrlPlaceholder: "{url}",
  deepSeekBaseUrl: "https://api.deepseek.com/anthropic (Standardm\xE4\xDFig wird DEEPSEEK_BASE_URL verwendet)",
  deepSeekEndpointHint: "Verwenden Sie einen API-Endpunkt, der mit Anthropic Messages kompatibel ist.",
  retryPolicy: "Wiederholungsrichtlinie",
  retryModeDefault: "Standard ({mode})",
  retryModeNormal: "Vor\xFCbergehende Fehler",
  retryModeAlways: "Alle Fehler",
  retryAlwaysHint: "Fehlgeschlagene Anfragen werden wiederholt, bis sie erfolgreich sind oder der Durchlauf gestoppt wird.",
  retryMaxRetries: "Max. Wiederholungen",
  retryCodes: "Fehlercodes",
  retryCodeEmptyResponse: "Leere Antwort",
  retryCodeInvalidToolArguments: "Ung\xFCltige Tool-Argumente",
  retryCodeRateLimit: "Ratenbegrenzung",
  retryCodeServer: "Serverfehler",
  retryCodeTimeout: "Zeit\xFCberschreitung",
  retryCodeTransport: "Netzwerkfehler",
  retryCodeStreamClosed: "Stream vorzeitig beendet",
  retryCodeMalformedResponse: "Fehlerhafte Antwort",
  retryCodeQuota: "Kontingent ersch\xF6pft",
  retryCodeCustom: "Benutzerdefinierter Fehlercode",
  retryCodeAdd: "Hinzuf\xFCgen",
  retryInitialDelay: "Anfangsverz\xF6gerung (ms)",
  retryMaxDelay: "Max. Verz\xF6gerung (ms)",
  retryJitter: "Jitter-Anteil",
  retryBackoff: "Backoff",
  retryValueNumber: "Geben Sie eine Zahl ein.",
  retryValueInteger: "Geben Sie eine ganze Zahl ein.",
  retryValuePositive: "Muss gr\xF6\xDFer als 0 sein.",
  retryValueMin: "Muss mindestens {min} sein.",
  retryValueMax: "Darf h\xF6chstens {max} sein.",
  retryCodesInvalid: "Fehlercodes m\xFCssen nicht leerer Text sein.",
  retryCodesDuplicate: "Jeder Fehlercode darf nur einmal vorkommen.",
  retryDelayOrder: "Die anf\xE4ngliche Verz\xF6gerung darf die maximale Verz\xF6gerung nicht \xFCberschreiten.",
  models: "Modelle",
  modelsInherited: "Alle Modelle des integrierten Katalogs werden verwendet. Nach dem Ausw\xE4hlen oder Hinzuf\xFCgen werden nur die Modelle der Liste angeboten.",
  modelsCustomized: "Angepasst",
  resetModels: "Standardeinstellungen wiederherstellen",
  model: "Modell",
  modelId: "Modell-ID",
  modelName: "Anzeigename",
  modelNamePlaceholder: "Verwendet die Modell-ID, wenn sie leer ist",
  contextWindow: "Kontextfenster",
  contextWindowPlaceholder: "Verwendet die Standardeinstellung des Anbieters",
  maxTokens: "Maximale Anzahl ausgegebener Token",
  maxTokensPlaceholder: "Verwendet die Standardeinstellung des Anbieters",
  modelAdvanced: "Modelloptionen",
  modelInputTypes: "Eingabetypen",
  modelInputText: "Text",
  modelInputImage: "Bild",
  modelReasoning: "Argumentationsebenen",
  modelReasoningLevel: "Ebene",
  modelReasoningValue: "API-Wert",
  modelReasoningHelp: "\xDCber Argumentationsebenen",
  modelReasoningHelpText: "Der API-Wert wird im Feld f\xFCr den Denkaufwand der Anfrage gesendet, etwa reasoning_effort bei OpenAI. Standardm\xE4\xDFig wird der Stufenname verwendet; gibt die API-Dokumentation des Modellanbieters einen anderen Wert vor, verwenden Sie diesen. F\xFCgen Sie Aus nur hinzu, wenn das Modell das Denken deaktivieren kann; es ben\xF6tigt keinen Wert, und ein bereits konfigurierter Wert bleibt erhalten und wird gesendet.",
  modelReasoningNeedsLevel: "F\xFCgen Sie neben \u201EAus\u201C mindestens eine Ebene hinzu oder deaktivieren Sie die Argumentationsebenen.",
  modelReasoningValueRequired: "Jede Ebene au\xDFer Off ben\xF6tigt einen API-Wert und kein Wert darf leer sein.",
  modelReasoningLevelsOnly: "Dieses API-Protokoll akzeptiert nur die Stufen minimal, low, medium, high und xhigh, jeweils mit dem Stufennamen als API-Wert. \xC4ndern oder entfernen Sie die anderen Stufen.",
  modelReasoningAdd: "Ebene hinzuf\xFCgen",
  modelReasoningRemove: "Ebene l\xF6schen",
  modelReasoningOffValuePlaceholder: "Schaltet das Denken aus",
  addModel: "Modell hinzuf\xFCgen",
  removeModel: "Modell l\xF6schen",
  modelsEmpty: "Im Selektor werden keine Modelle angezeigt. Nicht gelistete Ausweise k\xF6nnen weiterhin direkt versendet werden.",
  keyBlank: "Geben Sie den API-Schl\xFCssel ein oder lassen Sie das Feld leer, um den gespeicherten Schl\xFCssel beizubehalten.",
  keyBlankNew: "Geben Sie den API-Schl\xFCssel ein oder lassen Sie das Feld leer, wenn dieser Anbieter auf andere Weise authentifiziert.",
  keyIllegalCharacters: "Dieser API-Schl\xFCssel hat kein g\xFCltiges Format. Bitte \xFCberpr\xFCfen Sie es.",
  modelIdRequired: "Modell-ID ist erforderlich.",
  modelIdDuplicate: "Die Modell-ID muss eindeutig sein.",
  modelNameInvalid: "Der Anzeigename darf nicht leer sein.",
  modelContextInvalid: "Das Kontextfenster muss eine positive Zahl sein, z. B. 131072, 256K oder 1M.",
  modelMaxTokensInvalid: "Die maximale Anzahl an Ausgabetokens muss eine positive Zahl sein, z.\xA0B. 8192, 64K oder 1M.",
  advancedHint: "Andere Felder befinden sich in cordis.patch.yml; Bearbeiten Sie diesen Abschnitt direkt.",
  modelCapacityInvalid: "Eine Kapazit\xE4t muss eine Zahl sein, optional mit dem Suffix K oder M.",
  modelDuplicate: "Jede Modell-ID darf einmal vorkommen.",
  fetchModels: "Verf\xFCgbare Modelle abrufen",
  fetching: "Den Anbieter fragen...",
  fetchNeedsBaseUrl: "Geben Sie zuerst die Basis-URL ein und rufen Sie sie dann ab.",
  fetchEmpty: "Der Anbieter listete keine Modelle auf. F\xFCgen Sie sie von Hand hinzu.",
  fetchTitle: "W\xE4hlen Sie Modelle",
  fetchDescription: "Dies sind die Modelle, die dieser Anbieter zur Verf\xFCgung hat. Gepr\xFCfte Modelle bilden die Liste.",
  fetchSearch: "Modelle suchen",
  fetchNoMatches: "Keine passenden Modelle.",
  fetchSelectAll: "Alles ausw\xE4hlen",
  fetchDeselectAll: "Alle abw\xE4hlen",
  fetchAdopt: "Liste aktualisieren",
  fetchKeepOne: "Lassen Sie mindestens ein Modell \xFCberpr\xFCft.",
  customTag: "Benutzerdefiniert",
  customRoute: "Anbieter-ID",
  customRouteHint: "Bezeichner in Kleinbuchstaben, beginnend mit einem Buchstaben, der diesen Anbieter in Anfragen und als Anmeldeinformationsname eindeutig benennt.",
  customRouteInvalid: "Beginnen Sie mit einem Kleinbuchstaben; dann Kleinbuchstaben, Ziffern und Bindestriche.",
  customRouteTaken: "Ein Anbieter verwendet diese ID bereits.",
  customDisplayName: "Anzeigename",
  customApi: "API-Protokoll",
  customApiUnset: "Nicht ausgew\xE4hlt",
  protocolOpenAiCompletions: "OpenAI-Chat-Abschl\xFCsse",
  protocolOpenAiResponses: "OpenAI-Antworten",
  protocolAnthropicMessages: "Anthropische Botschaften",
  protocolGemini: "Gemini API",
  customNeedsBaseUrl: "Ein benutzerdefinierter Anbieter ben\xF6tigt eine Basis-URL.",
  customBaseUrlInvalid: "Geben Sie eine g\xFCltige HTTP- oder HTTPS-URL ein.",
  customNeedsModels: "Ein benutzerdefinierter Anbieter ben\xF6tigt mindestens ein Modell.",
  customBaseUrlPlaceholder: "https://gateway.example/v1",
  customAnthropicBaseUrlPlaceholder: "https://gateway.example",
  customGeminiBaseUrlPlaceholder: "https://gateway.example/v1beta",
  settingsPathUnresolvable: "Unaufl\xF6sbarer Einstellungspfad",
  create: "Anbieter erstellen",
  creating: "Erstellen\u2026",
  welcomeTitle: "Vorschauhinweis",
  welcomeBody: "DeepSeek Harness 0.2 befindet sich noch in der Vorschau und viele Bereiche m\xFCssen weiter verbessert und verfeinert werden. Wir freuen uns \xFCber Feedback und Vorschl\xE4ge aller Entwickler und Benutzer. Die neue Desktop-App richtet sich nun an ein breites Nutzerspektrum, w\xE4hrend entwicklerbezogene erweiterte Funktionen in den Einstellungen aktiviert werden k\xF6nnen. Es wird erwartet, dass die Produktfunktionen und Plugin-APIs von DeepSeek Harness ihre schnelle Iteration und Weiterentwicklung fortsetzen und sich im Laufe der Zeit allm\xE4hlich stabilisieren. Wir hei\xDFen jeden willkommen, seine Ideen mit DeepSeek Harness zum Leben zu erwecken und sich an der Community zu beteiligen, um das Plugin-\xD6kosystem zu bereichern.",
  welcomeContinue: "Weiter",
  welcomeError: "Die Best\xE4tigung konnte nicht gespeichert werden. Bitte versuchen Sie es erneut.",
  onboardingTitle: "F\xFCgen Sie einen API-Schl\xFCssel hinzu, um loszulegen",
  onboardingDescription: "Konfigurieren Sie den offiziellen DeepSeek-Anbieter, um mit der Erstellung zu beginnen.",
  onboardingLater: "Sp\xE4ter konfigurieren",
  onboardingSave: "Speichern und fortfahren",
  onboardingSaving: "Speichern\u2026",
  keyRequired: "Geben Sie einen API-Schl\xFCssel ein, um fortzufahren."
};
var ru = {
  nav: "\u041C\u043E\u0434\u0435\u043B\u0438",
  deepSeekAccount: "DeepSeek \u0410\u043A\u043A\u0430\u0443\u043D\u0442",
  title: "\u041C\u043E\u0434\u0435\u043B\u0438",
  intro: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043A\u043B\u044E\u0447\u0438 API, \u0447\u0442\u043E\u0431\u044B \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C \u043C\u043E\u0434\u0435\u043B\u0438 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0445 \u043F\u043E\u0441\u0442\u0430\u0432\u0449\u0438\u043A\u043E\u0432.",
  edit: "\u0420\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C",
  editProvider: "\u0420\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C {provider}",
  remove: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C",
  removeProvider: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C {provider}",
  deleteTitle: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C {provider}?",
  deleteDescription: "\u0423\u0434\u0430\u043B\u0435\u043D\u0438\u0435 {provider} \u0443\u0434\u0430\u043B\u044F\u0435\u0442 \u0435\u0433\u043E \u043A\u043E\u043D\u0444\u0438\u0433\u0443\u0440\u0430\u0446\u0438\u044E. \u041B\u044E\u0431\u044B\u0435 \u0443\u0447\u0435\u0442\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u043E\u043D \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u0442, \u0443\u043F\u0440\u0430\u0432\u043B\u044F\u044E\u0442\u0441\u044F \u0433\u0434\u0435-\u0442\u043E \u0435\u0449\u0435 \u0438 \u0431\u0443\u0434\u0443\u0442 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u044B.",
  deleteDescriptionWithCredential: "\u0423\u0434\u0430\u043B\u0435\u043D\u0438\u0435 {provider} \u0443\u0434\u0430\u043B\u044F\u0435\u0442 \u0435\u0433\u043E \u043A\u043E\u043D\u0444\u0438\u0433\u0443\u0440\u0430\u0446\u0438\u044E \u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043D\u044B\u0439 \u043A\u043B\u044E\u0447 API.",
  deleteConfirm: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C {provider}",
  deleting: "\u0423\u0434\u0430\u043B\u0435\u043D\u0438\u0435 {provider}\u2026",
  add: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u043F\u043E\u0441\u0442\u0430\u0432\u0449\u0438\u043A\u0430 \u043C\u043E\u0434\u0435\u043B\u0435\u0439",
  addMode: "\u041A\u0430\u043A \u0434\u043E\u0431\u0430\u0432\u0438\u0442\u044C",
  addCatalog: "\u0421\u0442\u043E\u0440\u043E\u043D\u043D\u0438\u0439 \u043F\u043E\u0441\u0442\u0430\u0432\u0449\u0438\u043A \u043C\u043E\u0434\u0435\u043B\u0435\u0439",
  addCustom: "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u0441\u043A\u0430\u044F \u043C\u043E\u0434\u0435\u043B\u044C API",
  addCatalogHint: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 OpenAI, Anthropic, Kimi \u0438\u043B\u0438 \u0434\u0440\u0443\u0433\u043E\u0433\u043E \u043F\u0440\u043E\u0432\u0430\u0439\u0434\u0435\u0440\u0430 \u0438\u0437 \u0432\u0441\u0442\u0440\u043E\u0435\u043D\u043D\u043E\u0433\u043E \u043A\u0430\u0442\u0430\u043B\u043E\u0433\u0430 \u0438 \u0432\u0432\u0435\u0434\u0438\u0442\u0435 \u0435\u0433\u043E \u043A\u043B\u044E\u0447 API.",
  addCustomHint: "\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u0435 \u0440\u0435\u043B\u0435, \u0430\u0432\u0442\u043E\u043D\u043E\u043C\u043D\u044B\u0439 \u0441\u0435\u0440\u0432\u0435\u0440 \u0438\u043B\u0438 \u043B\u044E\u0431\u0443\u044E \u0434\u0440\u0443\u0433\u0443\u044E \u043A\u043E\u043D\u0435\u0447\u043D\u0443\u044E \u0442\u043E\u0447\u043A\u0443, \u0441\u043E\u0432\u043C\u0435\u0441\u0442\u0438\u043C\u0443\u044E \u0441 OpenAI, Anthropic \u0438\u043B\u0438 Gemini, \u043F\u043E \u0435\u0435 \u0431\u0430\u0437\u043E\u0432\u043E\u043C\u0443 URL-\u0430\u0434\u0440\u0435\u0441\u0443, \u043F\u0440\u043E\u0442\u043E\u043A\u043E\u043B\u0443 \u0438 \u043C\u043E\u0434\u0435\u043B\u0438.",
  addCatalogExhausted: "\u041A\u0430\u0436\u0434\u044B\u0439 \u043F\u043E\u0441\u0442\u0430\u0432\u0449\u0438\u043A \u043A\u0430\u0442\u0430\u043B\u043E\u0433\u0430 \u0443\u0436\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043D.",
  addCustomUnavailable: "\u041F\u0440\u043E\u0442\u043E\u043A\u043E\u043B API \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u0434\u043B\u044F \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u044F.",
  provider: "\u041F\u043E\u0441\u0442\u0430\u0432\u0449\u0438\u043A",
  close: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C",
  cancel: "\u041E\u0442\u043C\u0435\u043D\u0430",
  apply: "\u041F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u044C",
  applying: "\u041F\u0440\u0438\u043C\u0435\u043D\u0435\u043D\u0438\u0435\u2026",
  savedProvider: "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E {provider}.",
  credentialConfigured: "\u041A\u043B\u044E\u0447 API \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043D",
  credentialMissing: "\u041A\u043B\u044E\u0447 API \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0443\u0435\u0442",
  accountSignedIn: "\u0412\u043E\u0448\u0451\u043B \u0432 \u0441\u0438\u0441\u0442\u0435\u043C\u0443",
  readOnly: "\u0412 \u044D\u0442\u043E\u043C \u0440\u0430\u0437\u0432\u0435\u0440\u0442\u044B\u0432\u0430\u043D\u0438\u0438 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442 \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043A \u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u0442\u043E\u043B\u044C\u043A\u043E \u0434\u043B\u044F \u0447\u0442\u0435\u043D\u0438\u044F.",
  loadFailed: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043A\u0430\u0442\u0430\u043B\u043E\u0433 \u043F\u043E\u0441\u0442\u0430\u0432\u0449\u0438\u043A\u0430",
  conflict: "\u041A\u0442\u043E-\u0442\u043E \u0434\u0440\u0443\u0433\u043E\u0439 \u0438\u0437\u043C\u0435\u043D\u0438\u043B \u044D\u0442\u0438 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438, \u043F\u043E\u043A\u0430 \u044D\u0442\u0430 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 \u0431\u044B\u043B\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u0430. \u0417\u0430\u043A\u0440\u043E\u0439\u0442\u0435 \u0435\u0433\u043E \u0438 \u043E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0441\u043D\u043E\u0432\u0430, \u0447\u0442\u043E\u0431\u044B \u0440\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0442\u0435\u043A\u0443\u0449\u0438\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F.",
  modelsGuide: "\u0420\u0443\u043A\u043E\u0432\u043E\u0434\u0441\u0442\u0432\u043E \u043F\u043E \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0435 \u043C\u043E\u0434\u0435\u043B\u0435\u0439",
  modelsGuideUrl: "https://deepseek-harness.github.io/deepseek-harness/en/guide/providers",
  retry: "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C",
  keyInput: "\u041A\u043B\u044E\u0447 API",
  keyReveal: "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0441\u0435\u043A\u0440\u0435\u0442",
  keyHide: "\u0421\u043A\u0440\u044B\u0442\u044C \u0441\u0435\u043A\u0440\u0435\u0442",
  keyPlaceholder: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0441\u0432\u043E\u0439 \u043A\u043B\u044E\u0447 API",
  keyReplacementPlaceholder: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043D\u043E\u0432\u044B\u0439 API-\u043A\u043B\u044E\u0447",
  keyReplace: "\u0417\u0430\u043C\u0435\u043D\u0438\u0442\u044C API-\u043A\u043B\u044E\u0447",
  keyClear: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C API-\u043A\u043B\u044E\u0447",
  keyPlaceholderFallback: "\u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043F\u0443\u0441\u0442\u044B\u043C, \u0447\u0442\u043E\u0431\u044B \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C env \u0432 \u043A\u0430\u0447\u0435\u0441\u0442\u0432\u0435 \u0430\u0443\u0442\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0446\u0438\u0438 ({hint})",
  keyRemovePending: "\u041F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u044B\u0439 API-\u043A\u043B\u044E\u0447 \u0438 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C \u0430\u0443\u0442\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0446\u0438\u044E \u0438\u0437 \u043E\u043A\u0440\u0443\u0436\u0435\u043D\u0438\u044F.",
  keyRemoveApplied: "\u041A\u043B\u044E\u0447 \u0443\u0434\u0430\u043B\u0451\u043D. \u041F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u0435 \u0435\u0449\u0451 \u0440\u0430\u0437 \u0434\u043B\u044F \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0438\u044F \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438; \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u0435 \u043D\u0435\u043B\u044C\u0437\u044F \u043E\u0442\u043C\u0435\u043D\u0438\u0442\u044C.",
  keyFallbackMissing: "\u041F\u0435\u0440\u0435\u043C\u0435\u043D\u043D\u0430\u044F Env \u043D\u0435 \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0435\u043D\u0430. \u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043A\u043B\u044E\u0447 API \u0438\u043B\u0438 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u0442\u0435 {hint} \u0432 \u0441\u0432\u043E\u0435\u0439 \u0441\u0440\u0435\u0434\u0435.",
  keyFallbackDetected: "\u041E\u0431\u043D\u0430\u0440\u0443\u0436\u0435\u043D\u0430 \u043F\u0435\u0440\u0435\u043C\u0435\u043D\u043D\u0430\u044F Env. ({hint})",
  keyFallbackDetectedHidden: "\u041E\u0431\u043D\u0430\u0440\u0443\u0436\u0435\u043D\u0430 \u043F\u0435\u0440\u0435\u043C\u0435\u043D\u043D\u0430\u044F Env.",
  keyFallbackUnchecked: "\u0421\u0442\u0430\u0442\u0443\u0441 \u044D\u043A\u043E\u043B\u043E\u0433\u0438\u0447\u0435\u0441\u043A\u043E\u0439 \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043A\u0430\u0446\u0438\u0438 \u043D\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D.",
  keyHelp: "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043D\u044B\u0435 \u0443\u0447\u0435\u0442\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u044E\u0442\u0441\u044F \u0432 \u043F\u0435\u0440\u0432\u0443\u044E \u043E\u0447\u0435\u0440\u0435\u0434\u044C. \u0417\u0434\u0435\u0441\u044C \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u044B \u0440\u0435\u0437\u0435\u0440\u0432\u043D\u044B\u0435 \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u044B \u0441\u0440\u0435\u0434\u044B \u0432 \u043F\u043E\u0440\u044F\u0434\u043A\u0435: {env}. \u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0430\u043C\u0438 \u044F\u0432\u043B\u044F\u044E\u0442\u0441\u044F \u0441\u0440\u0435\u0434\u0430 \u0437\u0430\u043F\u0443\u0441\u043A\u0430, $cwd/.env, \u0437\u0430\u0442\u0435\u043C $DSH_HOME/.env.",
  authHelp: "\u0414\u0435\u0442\u0430\u043B\u0438 \u0430\u0443\u0442\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0446\u0438\u0438",
  customized: "\u0414\u043E\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438",
  baseUrl: "\u0411\u0430\u0437\u043E\u0432\u044B\u0439 URL",
  baseUrlDefault: "\u041D\u0435\u0442 \u043A\u043E\u043D\u0435\u0447\u043D\u043E\u0439 \u0442\u043E\u0447\u043A\u0438 \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E",
  baseUrlEnvironment: "\u041A\u043E\u043D\u0444\u0438\u0433\u0443\u0440\u0430\u0446\u0438\u044F \u043A\u043E\u043D\u0435\u0447\u043D\u043E\u0439 \u0442\u043E\u0447\u043A\u0438 \u043F\u043E\u0441\u0442\u0430\u0432\u0449\u0438\u043A\u0430: {env}.",
  baseUrlConfigured: "\u041A\u043E\u043D\u0435\u0447\u043D\u0430\u044F \u0442\u043E\u0447\u043A\u0430, \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043D\u043D\u0430\u044F \u043F\u043E\u0441\u0442\u0430\u0432\u0449\u0438\u043A\u043E\u043C",
  baseUrlPlaceholder: "{url}",
  deepSeekBaseUrl: "https://api.deepseek.com/anthropic (\u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u0442\u0441\u044F DEEPSEEK_BASE_URL)",
  deepSeekEndpointHint: "\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435 \u043A\u043E\u043D\u0435\u0447\u043D\u0443\u044E \u0442\u043E\u0447\u043A\u0443 API, \u0441\u043E\u0432\u043C\u0435\u0441\u0442\u0438\u043C\u0443\u044E \u0441 \u0430\u043D\u0442\u0440\u043E\u043F\u043D\u044B\u043C\u0438 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F\u043C\u0438.",
  retryPolicy: "\u041F\u043E\u043B\u0438\u0442\u0438\u043A\u0430 \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u044B\u0445 \u043F\u043E\u043F\u044B\u0442\u043E\u043A",
  retryModeDefault: "\u041F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E ({mode})",
  retryModeNormal: "\u0412\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0435 \u043E\u0448\u0438\u0431\u043A\u0438",
  retryModeAlways: "\u041B\u044E\u0431\u044B\u0435 \u043E\u0448\u0438\u0431\u043A\u0438",
  retryAlwaysHint: "\u041D\u0435\u0443\u0434\u0430\u0447\u043D\u044B\u0435 \u0437\u0430\u043F\u0440\u043E\u0441\u044B \u043F\u043E\u0432\u0442\u043E\u0440\u044F\u044E\u0442\u0441\u044F \u0434\u043E \u0443\u0441\u043F\u0435\u0445\u0430 \u0438\u043B\u0438 \u0434\u043E \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438 \u0445\u043E\u0434\u0430.",
  retryMaxRetries: "\u041C\u0430\u043A\u0441. \u0447\u0438\u0441\u043B\u043E \u043F\u043E\u0432\u0442\u043E\u0440\u043E\u0432",
  retryCodes: "\u041A\u043E\u0434\u044B \u043E\u0448\u0438\u0431\u043E\u043A",
  retryCodeEmptyResponse: "\u041F\u0443\u0441\u0442\u043E\u0439 \u043E\u0442\u0432\u0435\u0442",
  retryCodeInvalidToolArguments: "\u041D\u0435\u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u044B\u0435 \u0430\u0440\u0433\u0443\u043C\u0435\u043D\u0442\u044B \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u0430",
  retryCodeRateLimit: "\u041B\u0438\u043C\u0438\u0442 \u0437\u0430\u043F\u0440\u043E\u0441\u043E\u0432",
  retryCodeServer: "\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0430",
  retryCodeTimeout: "\u0422\u0430\u0439\u043C-\u0430\u0443\u0442",
  retryCodeTransport: "\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u0435\u0442\u0438",
  retryCodeStreamClosed: "\u041F\u043E\u0442\u043E\u043A \u043F\u0440\u0435\u0440\u0432\u0430\u043D",
  retryCodeMalformedResponse: "\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u044B\u0439 \u043E\u0442\u0432\u0435\u0442",
  retryCodeQuota: "\u041A\u0432\u043E\u0442\u0430 \u0438\u0441\u0447\u0435\u0440\u043F\u0430\u043D\u0430",
  retryCodeCustom: "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u0441\u043A\u0438\u0439 \u043A\u043E\u0434 \u043E\u0448\u0438\u0431\u043A\u0438",
  retryCodeAdd: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C",
  retryInitialDelay: "\u041D\u0430\u0447\u0430\u043B\u044C\u043D\u0430\u044F \u0437\u0430\u0434\u0435\u0440\u0436\u043A\u0430 (ms)",
  retryMaxDelay: "\u041C\u0430\u043A\u0441. \u0437\u0430\u0434\u0435\u0440\u0436\u043A\u0430 (ms)",
  retryJitter: "\u041A\u043E\u044D\u0444\u0444\u0438\u0446\u0438\u0435\u043D\u0442 \u0434\u0436\u0438\u0442\u0442\u0435\u0440\u0430",
  retryBackoff: "\u041E\u0442\u0441\u0440\u043E\u0447\u043A\u0430",
  retryValueNumber: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0447\u0438\u0441\u043B\u043E.",
  retryValueInteger: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0446\u0435\u043B\u043E\u0435 \u0447\u0438\u0441\u043B\u043E.",
  retryValuePositive: "\u0414\u043E\u043B\u0436\u043D\u043E \u0431\u044B\u0442\u044C \u0431\u043E\u043B\u044C\u0448\u0435 0.",
  retryValueMin: "\u0414\u043E\u043B\u0436\u043D\u043E \u0431\u044B\u0442\u044C \u043D\u0435 \u043C\u0435\u043D\u044C\u0448\u0435 {min}.",
  retryValueMax: "\u0414\u043E\u043B\u0436\u043D\u043E \u0431\u044B\u0442\u044C \u043D\u0435 \u0431\u043E\u043B\u044C\u0448\u0435 {max}.",
  retryCodesInvalid: "\u041A\u043E\u0434\u044B \u043E\u0448\u0438\u0431\u043E\u043A \u0434\u043E\u043B\u0436\u043D\u044B \u0431\u044B\u0442\u044C \u043D\u0435\u043F\u0443\u0441\u0442\u044B\u043C \u0442\u0435\u043A\u0441\u0442\u043E\u043C.",
  retryCodesDuplicate: "\u041A\u0430\u0436\u0434\u044B\u0439 \u043A\u043E\u0434 \u043E\u0448\u0438\u0431\u043A\u0438 \u043C\u043E\u0436\u0435\u0442 \u0432\u0441\u0442\u0440\u0435\u0447\u0430\u0442\u044C\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u043E\u0434\u0438\u043D \u0440\u0430\u0437.",
  retryDelayOrder: "\u041D\u0430\u0447\u0430\u043B\u044C\u043D\u0430\u044F \u0437\u0430\u0434\u0435\u0440\u0436\u043A\u0430 \u043D\u0435 \u043C\u043E\u0436\u0435\u0442 \u043F\u0440\u0435\u0432\u044B\u0448\u0430\u0442\u044C \u043C\u0430\u043A\u0441\u0438\u043C\u0430\u043B\u044C\u043D\u0443\u044E.",
  models: "\u041C\u043E\u0434\u0435\u043B\u0438",
  modelsInherited: "\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u044E\u0442\u0441\u044F \u0432\u0441\u0435 \u043C\u043E\u0434\u0435\u043B\u0438 \u0432\u0441\u0442\u0440\u043E\u0435\u043D\u043D\u043E\u0433\u043E \u043A\u0430\u0442\u0430\u043B\u043E\u0433\u0430. \u041F\u043E\u0441\u043B\u0435 \u0432\u044B\u0431\u043E\u0440\u0430 \u0438\u043B\u0438 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u0438\u044F \u043C\u043E\u0434\u0435\u043B\u0435\u0439 \u043F\u0440\u0435\u0434\u043B\u0430\u0433\u0430\u044E\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u043C\u043E\u0434\u0435\u043B\u0438 \u0438\u0437 \u0441\u043F\u0438\u0441\u043A\u0430.",
  modelsCustomized: "\u041D\u0430\u0441\u0442\u0440\u043E\u0435\u043D\u043E",
  resetModels: "\u0412\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E",
  model: "\u041C\u043E\u0434\u0435\u043B\u044C",
  modelId: "\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043C\u043E\u0434\u0435\u043B\u0438",
  modelName: "\u041E\u0442\u043E\u0431\u0440\u0430\u0436\u0430\u0435\u043C\u043E\u0435 \u0438\u043C\u044F",
  modelNamePlaceholder: "\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u0442 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043C\u043E\u0434\u0435\u043B\u0438, \u043A\u043E\u0433\u0434\u0430 \u043E\u043D \u043F\u0443\u0441\u0442",
  contextWindow: "\u041A\u043E\u043D\u0442\u0435\u043A\u0441\u0442\u043D\u043E\u0435 \u043E\u043A\u043D\u043E",
  contextWindowPlaceholder: "\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u0442 \u043F\u043E\u0441\u0442\u0430\u0432\u0449\u0438\u043A\u0430 \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E",
  maxTokens: "\u041C\u0430\u043A\u0441\u0438\u043C\u0430\u043B\u044C\u043D\u043E\u0435 \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u0432\u044B\u0445\u043E\u0434\u043D\u044B\u0445 \u0442\u043E\u043A\u0435\u043D\u043E\u0432",
  maxTokensPlaceholder: "\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u0442 \u043F\u043E\u0441\u0442\u0430\u0432\u0449\u0438\u043A\u0430 \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E",
  modelAdvanced: "\u0412\u0430\u0440\u0438\u0430\u043D\u0442\u044B \u043C\u043E\u0434\u0435\u043B\u0438",
  modelInputTypes: "\u0422\u0438\u043F\u044B \u0432\u0432\u043E\u0434\u0430",
  modelInputText: "\u0422\u0435\u043A\u0441\u0442",
  modelInputImage: "\u0418\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435",
  modelReasoning: "\u0423\u0440\u043E\u0432\u043D\u0438 \u0440\u0430\u0441\u0441\u0443\u0436\u0434\u0435\u043D\u0438\u044F",
  modelReasoningLevel: "\u0423\u0440\u043E\u0432\u0435\u043D\u044C",
  modelReasoningValue: "\u0417\u043D\u0430\u0447\u0435\u043D\u0438\u0435 API",
  modelReasoningHelp: "\u041E\u0431 \u0443\u0440\u043E\u0432\u043D\u044F\u0445 \u0440\u0430\u0441\u0441\u0443\u0436\u0434\u0435\u043D\u0438\u044F",
  modelReasoningHelpText: "\u0417\u043D\u0430\u0447\u0435\u043D\u0438\u0435 API \u043F\u0435\u0440\u0435\u0434\u0430\u0451\u0442\u0441\u044F \u0432 \u043F\u043E\u043B\u0435 \u0443\u0440\u043E\u0432\u043D\u044F \u0440\u0430\u0441\u0441\u0443\u0436\u0434\u0435\u043D\u0438\u0439 \u0437\u0430\u043F\u0440\u043E\u0441\u0430, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 reasoning_effort \u0443 OpenAI. \u041F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u0442\u0441\u044F \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0443\u0440\u043E\u0432\u043D\u044F; \u0435\u0441\u043B\u0438 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430\u0446\u0438\u044F API \u043F\u043E\u0441\u0442\u0430\u0432\u0449\u0438\u043A\u0430 \u043C\u043E\u0434\u0435\u043B\u0438 \u0443\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 \u0434\u0440\u0443\u0433\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435, \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435 \u0435\u0433\u043E. \u0414\u043E\u0431\u0430\u0432\u043B\u044F\u0439\u0442\u0435 \xAB\u0412\u044B\u043A\u043B.\xBB \u0442\u043E\u043B\u044C\u043A\u043E \u0435\u0441\u043B\u0438 \u043C\u043E\u0434\u0435\u043B\u044C \u0443\u043C\u0435\u0435\u0442 \u043E\u0442\u043A\u043B\u044E\u0447\u0430\u0442\u044C \u0440\u0430\u0441\u0441\u0443\u0436\u0434\u0435\u043D\u0438\u044F; \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u043D\u0435 \u0442\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F, \u0430 \u0443\u0436\u0435 \u0437\u0430\u043F\u0438\u0441\u0430\u043D\u043D\u043E\u0435 \u0432 \u043A\u043E\u043D\u0444\u0438\u0433\u0443\u0440\u0430\u0446\u0438\u0438 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u0442\u0441\u044F \u0438 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442\u0441\u044F.",
  modelReasoningNeedsLevel: "\u0414\u043E\u0431\u0430\u0432\u044C\u0442\u0435 \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u0438\u043D \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u043F\u043E\u043C\u0438\u043C\u043E \xAB\u0412\u044B\u043A\u043B.\xBB \u0438\u043B\u0438 \u043E\u0442\u043A\u043B\u044E\u0447\u0438\u0442\u0435 \u0443\u0440\u043E\u0432\u043D\u0438 \u0440\u0430\u0441\u0441\u0443\u0436\u0434\u0435\u043D\u0438\u044F.",
  modelReasoningValueRequired: "\u0414\u043B\u044F \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u0443\u0440\u043E\u0432\u043D\u044F, \u043A\u0440\u043E\u043C\u0435 Off, \u0442\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 API, \u0438 \u043D\u0438 \u043E\u0434\u043D\u043E \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u043D\u0435 \u043C\u043E\u0436\u0435\u0442 \u0431\u044B\u0442\u044C \u043F\u0443\u0441\u0442\u044B\u043C.",
  modelReasoningLevelsOnly: "\u042D\u0442\u043E\u0442 \u043F\u0440\u043E\u0442\u043E\u043A\u043E\u043B API \u043F\u0440\u0438\u043D\u0438\u043C\u0430\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0443\u0440\u043E\u0432\u043D\u0438 minimal, low, medium, high \u0438 xhigh, \u0438 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 API \u0443 \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u0434\u043E\u043B\u0436\u043D\u043E \u0441\u043E\u0432\u043F\u0430\u0434\u0430\u0442\u044C \u0441 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435\u043C \u0443\u0440\u043E\u0432\u043D\u044F. \u0418\u0437\u043C\u0435\u043D\u0438\u0442\u0435 \u0438\u043B\u0438 \u0443\u0434\u0430\u043B\u0438\u0442\u0435 \u043E\u0441\u0442\u0430\u043B\u044C\u043D\u044B\u0435 \u0443\u0440\u043E\u0432\u043D\u0438.",
  modelReasoningAdd: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0443\u0440\u043E\u0432\u0435\u043D\u044C",
  modelReasoningRemove: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0443\u0440\u043E\u0432\u0435\u043D\u044C",
  modelReasoningOffValuePlaceholder: "\u041E\u0442\u043A\u043B\u044E\u0447\u0430\u0435\u0442 \u0440\u0430\u0441\u0441\u0443\u0436\u0434\u0435\u043D\u0438\u044F",
  addModel: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u043C\u043E\u0434\u0435\u043B\u044C",
  removeModel: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u043C\u043E\u0434\u0435\u043B\u044C",
  modelsEmpty: "\u0412 \u0441\u0435\u043B\u0435\u043A\u0442\u043E\u0440\u0435 \u043D\u0435 \u0431\u0443\u0434\u0443\u0442 \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u044B \u043C\u043E\u0434\u0435\u043B\u0438. \u041D\u0435\u0443\u043A\u0430\u0437\u0430\u043D\u043D\u044B\u0435 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440\u044B \u043F\u043E-\u043F\u0440\u0435\u0436\u043D\u0435\u043C\u0443 \u043C\u043E\u0436\u043D\u043E \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0442\u044C \u043D\u0430\u043F\u0440\u044F\u043C\u0443\u044E.",
  keyBlank: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043A\u043B\u044E\u0447 API \u0438\u043B\u0438 \u043E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043F\u043E\u043B\u0435 \u043F\u0443\u0441\u0442\u044B\u043C, \u0447\u0442\u043E\u0431\u044B \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043D\u044B\u0439.",
  keyBlankNew: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043A\u043B\u044E\u0447 API \u0438\u043B\u0438 \u043E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043F\u043E\u043B\u0435 \u043F\u0443\u0441\u0442\u044B\u043C, \u0435\u0441\u043B\u0438 \u044D\u0442\u043E\u0442 \u043F\u0440\u043E\u0432\u0430\u0439\u0434\u0435\u0440 \u0432\u044B\u043F\u043E\u043B\u043D\u044F\u0435\u0442 \u0430\u0443\u0442\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0446\u0438\u044E \u0434\u0440\u0443\u0433\u0438\u043C \u0441\u043F\u043E\u0441\u043E\u0431\u043E\u043C.",
  keyIllegalCharacters: "\u042D\u0442\u043E\u0442 \u043A\u043B\u044E\u0447 API \u0438\u043C\u0435\u0435\u0442 \u043D\u0435\u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u044B\u0439 \u0444\u043E\u0440\u043C\u0430\u0442. \u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430, \u043F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u044D\u0442\u043E.",
  modelIdRequired: "\u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043C\u043E\u0434\u0435\u043B\u0438.",
  modelIdDuplicate: "\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043C\u043E\u0434\u0435\u043B\u0438 \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u0442\u044C \u0443\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u043C.",
  modelNameInvalid: "\u041E\u0442\u043E\u0431\u0440\u0430\u0436\u0430\u0435\u043C\u043E\u0435 \u0438\u043C\u044F \u043D\u0435 \u043C\u043E\u0436\u0435\u0442 \u0431\u044B\u0442\u044C \u043F\u0443\u0441\u0442\u044B\u043C.",
  modelContextInvalid: "\u041A\u043E\u043D\u0442\u0435\u043A\u0441\u0442\u043D\u043E\u0435 \u043E\u043A\u043D\u043E \u0434\u043E\u043B\u0436\u043D\u043E \u0438\u043C\u0435\u0442\u044C \u043F\u043E\u043B\u043E\u0436\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 131072, 256K \u0438\u043B\u0438 1M.",
  modelMaxTokensInvalid: "\u041C\u0430\u043A\u0441\u0438\u043C\u0430\u043B\u044C\u043D\u043E\u0435 \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u0432\u044B\u0445\u043E\u0434\u043D\u044B\u0445 \u0442\u043E\u043A\u0435\u043D\u043E\u0432 \u0434\u043E\u043B\u0436\u043D\u043E \u0438\u043C\u0435\u0442\u044C \u043F\u043E\u043B\u043E\u0436\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 8192, 64K \u0438\u043B\u0438 1M.",
  advancedHint: "\u041E\u0441\u0442\u0430\u043B\u044C\u043D\u044B\u0435 \u043F\u043E\u043B\u044F \u043D\u0430\u0445\u043E\u0434\u044F\u0442\u0441\u044F \u0432 \u0444\u0430\u0439\u043B\u0435 cordis.patch.yml; \u043E\u0442\u0440\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u0443\u0439\u0442\u0435 \u044D\u0442\u043E\u0442 \u0440\u0430\u0437\u0434\u0435\u043B \u043D\u0430\u043F\u0440\u044F\u043C\u0443\u044E.",
  modelCapacityInvalid: "\u0415\u043C\u043A\u043E\u0441\u0442\u044C \u0434\u043E\u043B\u0436\u043D\u0430 \u0431\u044B\u0442\u044C \u0447\u0438\u0441\u043B\u043E\u043C, \u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E \u0441 \u0441\u0443\u0444\u0444\u0438\u043A\u0441\u043E\u043C K \u0438\u043B\u0438 M.",
  modelDuplicate: "\u041A\u0430\u0436\u0434\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043C\u043E\u0434\u0435\u043B\u0438 \u043C\u043E\u0436\u0435\u0442 \u043F\u043E\u044F\u0432\u0438\u0442\u044C\u0441\u044F \u043E\u0434\u0438\u043D \u0440\u0430\u0437.",
  fetchModels: "\u041F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B\u0435 \u043C\u043E\u0434\u0435\u043B\u0438",
  fetching: "\u0421\u043F\u0440\u043E\u0441\u0438\u043B \u0443 \u043F\u0440\u043E\u0432\u0430\u0439\u0434\u0435\u0440\u0430...",
  fetchNeedsBaseUrl: "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0432\u0432\u0435\u0434\u0438\u0442\u0435 \u0431\u0430\u0437\u043E\u0432\u044B\u0439 URL-\u0430\u0434\u0440\u0435\u0441, \u0430 \u0437\u0430\u0442\u0435\u043C \u0438\u0437\u0432\u043B\u0435\u043A\u0438\u0442\u0435 \u0435\u0433\u043E.",
  fetchEmpty: "\u041F\u043E\u0441\u0442\u0430\u0432\u0449\u0438\u043A \u043D\u0435 \u0443\u043A\u0430\u0437\u0430\u043B \u043C\u043E\u0434\u0435\u043B\u0435\u0439. \u0414\u043E\u0431\u0430\u0432\u044C\u0442\u0435 \u0438\u0445 \u0432\u0440\u0443\u0447\u043D\u0443\u044E.",
  fetchTitle: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043C\u043E\u0434\u0435\u043B\u0438",
  fetchDescription: "\u042D\u0442\u043E \u043C\u043E\u0434\u0435\u043B\u0438, \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B\u0435 \u0443 \u044D\u0442\u043E\u0433\u043E \u043F\u043E\u0441\u0442\u0430\u0432\u0449\u0438\u043A\u0430. \u041F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u044B\u0435 \u043C\u043E\u0434\u0435\u043B\u0438 \u0441\u043E\u0441\u0442\u0430\u0432\u043B\u044F\u044E\u0442 \u0441\u043F\u0438\u0441\u043E\u043A.",
  fetchSearch: "\u041F\u043E\u0438\u0441\u043A \u043C\u043E\u0434\u0435\u043B\u0435\u0439",
  fetchNoMatches: "\u041D\u0435\u0442 \u043F\u043E\u0434\u0445\u043E\u0434\u044F\u0449\u0438\u0445 \u043C\u043E\u0434\u0435\u043B\u0435\u0439.",
  fetchSelectAll: "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0432\u0441\u0435",
  fetchDeselectAll: "\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C \u0432\u044B\u0431\u043E\u0440 \u0432\u0441\u0435\u0445",
  fetchAdopt: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u0441\u043F\u0438\u0441\u043E\u043A",
  fetchKeepOne: "\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u043D\u0443 \u043C\u043E\u0434\u0435\u043B\u044C.",
  customTag: "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u0441\u043A\u0438\u0439",
  customRoute: "\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043F\u043E\u0441\u0442\u0430\u0432\u0449\u0438\u043A\u0430",
  customRouteHint: "\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0432 \u043D\u0438\u0436\u043D\u0435\u043C \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0435, \u043D\u0430\u0447\u0438\u043D\u0430\u044E\u0449\u0438\u0439\u0441\u044F \u0441 \u0431\u0443\u043A\u0432\u044B, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u0443\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u043E \u043D\u0430\u0437\u044B\u0432\u0430\u0435\u0442 \u044D\u0442\u043E\u0433\u043E \u043F\u043E\u0441\u0442\u0430\u0432\u0449\u0438\u043A\u0430 \u0432 \u0437\u0430\u043F\u0440\u043E\u0441\u0430\u0445 \u0438 \u0432 \u043A\u0430\u0447\u0435\u0441\u0442\u0432\u0435 \u0435\u0433\u043E \u0443\u0447\u0435\u0442\u043D\u043E\u0433\u043E \u0438\u043C\u0435\u043D\u0438.",
  customRouteInvalid: "\u041D\u0430\u0447\u043D\u0438\u0442\u0435 \u0441\u043E \u0441\u0442\u0440\u043E\u0447\u043D\u043E\u0439 \u0431\u0443\u043A\u0432\u044B; \u0437\u0430\u0442\u0435\u043C \u0441\u0442\u0440\u043E\u0447\u043D\u044B\u0435 \u0431\u0443\u043A\u0432\u044B, \u0446\u0438\u0444\u0440\u044B \u0438 \u0442\u0438\u0440\u0435.",
  customRouteTaken: "\u041F\u043E\u0441\u0442\u0430\u0432\u0449\u0438\u043A \u0443\u0436\u0435 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u0442 \u044D\u0442\u043E\u0442 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440.",
  customDisplayName: "\u041E\u0442\u043E\u0431\u0440\u0430\u0436\u0430\u0435\u043C\u043E\u0435 \u0438\u043C\u044F",
  customApi: "\u041F\u0440\u043E\u0442\u043E\u043A\u043E\u043B API",
  customApiUnset: "\u041D\u0435 \u0432\u044B\u0431\u0440\u0430\u043D\u043E",
  protocolOpenAiCompletions: "\u0417\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0438\u044F \u0447\u0430\u0442\u0430 OpenAI",
  protocolOpenAiResponses: "\u041E\u0442\u0432\u0435\u0442\u044B OpenAI",
  protocolAnthropicMessages: "\u0410\u043D\u0442\u0440\u043E\u043F\u043D\u044B\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F",
  protocolGemini: "Gemini API",
  customNeedsBaseUrl: "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u0441\u043A\u043E\u043C\u0443 \u043F\u043E\u0441\u0442\u0430\u0432\u0449\u0438\u043A\u0443 \u043D\u0443\u0436\u0435\u043D \u0431\u0430\u0437\u043E\u0432\u044B\u0439 URL-\u0430\u0434\u0440\u0435\u0441.",
  customBaseUrlInvalid: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439 URL-\u0430\u0434\u0440\u0435\u0441 HTTP \u0438\u043B\u0438 HTTPS.",
  customNeedsModels: "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u0441\u043A\u043E\u043C\u0443 \u043F\u043E\u0441\u0442\u0430\u0432\u0449\u0438\u043A\u0443 \u043D\u0443\u0436\u043D\u0430 \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u043D\u0430 \u043C\u043E\u0434\u0435\u043B\u044C.",
  customBaseUrlPlaceholder: "https://gateway.example/v1",
  customAnthropicBaseUrlPlaceholder: "https://gateway.example",
  customGeminiBaseUrlPlaceholder: "https://gateway.example/v1beta",
  settingsPathUnresolvable: "\u043D\u0435\u0440\u0430\u0437\u0440\u0435\u0448\u0438\u043C\u044B\u0439 \u043F\u0443\u0442\u044C \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043A",
  create: "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u043F\u043E\u0441\u0442\u0430\u0432\u0449\u0438\u043A\u0430",
  creating: "\u0421\u043E\u0437\u0434\u0430\u043D\u0438\u0435\u2026",
  welcomeTitle: "\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u0435 \u043E \u043F\u0440\u0435\u0434\u0432\u0430\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u043C \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0435",
  welcomeBody: "DeepSeek Harness 0.2 \u0432\u0441\u0435 \u0435\u0449\u0435 \u043D\u0430\u0445\u043E\u0434\u0438\u0442\u0441\u044F \u0432 \u043F\u0440\u0435\u0434\u0432\u0430\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0439 \u0432\u0435\u0440\u0441\u0438\u0438, \u0438 \u043C\u043D\u043E\u0433\u0438\u0435 \u043E\u0431\u043B\u0430\u0441\u0442\u0438 \u043D\u0443\u0436\u0434\u0430\u044E\u0442\u0441\u044F \u0432 \u0434\u0430\u043B\u044C\u043D\u0435\u0439\u0448\u0435\u043C \u0443\u043B\u0443\u0447\u0448\u0435\u043D\u0438\u0438 \u0438 \u0434\u043E\u0440\u0430\u0431\u043E\u0442\u043A\u0435. \u041C\u044B \u043F\u0440\u0438\u0432\u0435\u0442\u0441\u0442\u0432\u0443\u0435\u043C \u043E\u0442\u0437\u044B\u0432\u044B \u0438 \u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u044F \u043E\u0442 \u0432\u0441\u0435\u0445 \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u0447\u0438\u043A\u043E\u0432 \u0438 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0435\u0439. \u041D\u043E\u0432\u043E\u0435 \u043D\u0430\u0441\u0442\u043E\u043B\u044C\u043D\u043E\u0435 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u0442\u0435\u043F\u0435\u0440\u044C \u043E\u0440\u0438\u0435\u043D\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u043E \u043D\u0430 \u0448\u0438\u0440\u043E\u043A\u0438\u0439 \u043A\u0440\u0443\u0433 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0435\u0439, \u0430 \u0440\u0430\u0441\u0448\u0438\u0440\u0435\u043D\u043D\u044B\u0435 \u0444\u0443\u043D\u043A\u0446\u0438\u0438, \u0441\u0432\u044F\u0437\u0430\u043D\u043D\u044B\u0435 \u0441 \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u0447\u0438\u043A\u043E\u043C, \u043C\u043E\u0436\u043D\u043E \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0432 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430\u0445. \u041E\u0436\u0438\u0434\u0430\u0435\u0442\u0441\u044F, \u0447\u0442\u043E \u0444\u0443\u043D\u043A\u0446\u0438\u0438 \u043F\u0440\u043E\u0434\u0443\u043A\u0442\u0430 DeepSeek Harness \u0438 API-\u0438\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441\u044B \u043F\u043B\u0430\u0433\u0438\u043D\u043E\u0432 \u0431\u0443\u0434\u0443\u0442 \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0430\u0442\u044C \u0431\u044B\u0441\u0442\u0440\u043E \u043C\u0435\u043D\u044F\u0442\u044C\u0441\u044F \u0438 \u0440\u0430\u0437\u0432\u0438\u0432\u0430\u0442\u044C\u0441\u044F \u0438 \u0441\u043E \u0432\u0440\u0435\u043C\u0435\u043D\u0435\u043C \u0431\u0443\u0434\u0443\u0442 \u043F\u043E\u0441\u0442\u0435\u043F\u0435\u043D\u043D\u043E \u0441\u0442\u0430\u0431\u0438\u043B\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u0442\u044C\u0441\u044F. \n\n\u041C\u044B \u043D\u0430\u0434\u0435\u0435\u043C\u0441\u044F \u0438\u0437\u0443\u0447\u0438\u0442\u044C \u043F\u0440\u0435\u0434\u0435\u043B\u044B \u0438\u043D\u0442\u0435\u043B\u043B\u0435\u043A\u0442\u0430 \u0432\u043C\u0435\u0441\u0442\u0435 \u0441 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F\u043C\u0438 \u0438 \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u0447\u0438\u043A\u0430\u043C\u0438 \u043F\u043E \u0432\u0441\u0435\u043C\u0443 \u043C\u0438\u0440\u0443, \u043E\u043F\u0438\u0440\u0430\u044F\u0441\u044C \u043D\u0430 \u043C\u043D\u043E\u0433\u043E\u0440\u0430\u0437\u043E\u0432\u0443\u044E \u0438 \u043A\u043E\u043C\u043F\u043E\u043D\u0443\u0435\u043C\u0443\u044E \u0438\u043D\u0444\u0440\u0430\u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0443 \u0441 \u043E\u0442\u043A\u0440\u044B\u0442\u044B\u043C \u0438\u0441\u0445\u043E\u0434\u043D\u044B\u043C \u043A\u043E\u0434\u043E\u043C. \u041C\u044B \u043F\u0440\u0438\u0433\u043B\u0430\u0448\u0430\u0435\u043C \u0432\u0441\u0435\u0445 \u0432\u043E\u043F\u043B\u043E\u0442\u0438\u0442\u044C \u0441\u0432\u043E\u0438 \u0438\u0434\u0435\u0438 \u0432 \u0436\u0438\u0437\u043D\u044C \u0441 \u043F\u043E\u043C\u043E\u0449\u044C\u044E DeepSeek Harness \u0438 \u043F\u0440\u0438\u043D\u044F\u0442\u044C \u0443\u0447\u0430\u0441\u0442\u0438\u0435 \u0432 \u0441\u043E\u043E\u0431\u0449\u0435\u0441\u0442\u0432\u0435, \u0447\u0442\u043E\u0431\u044B \u043E\u0431\u043E\u0433\u0430\u0442\u0438\u0442\u044C \u044D\u043A\u043E\u0441\u0438\u0441\u0442\u0435\u043C\u0443 \u043F\u043B\u0430\u0433\u0438\u043D\u043E\u0432.",
  welcomeContinue: "\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C",
  welcomeError: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u0435. \u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430, \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0435\u0449\u0435 \u0440\u0430\u0437.",
  onboardingTitle: "\u0414\u043E\u0431\u0430\u0432\u044C\u0442\u0435 \u043A\u043B\u044E\u0447 API, \u0447\u0442\u043E\u0431\u044B \u043D\u0430\u0447\u0430\u0442\u044C \u0440\u0430\u0431\u043E\u0442\u0443.",
  onboardingDescription: "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u0442\u0435 \u043E\u0444\u0438\u0446\u0438\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u043F\u043E\u0441\u0442\u0430\u0432\u0449\u0438\u043A\u0430 DeepSeek, \u0447\u0442\u043E\u0431\u044B \u043D\u0430\u0447\u0430\u0442\u044C \u0441\u0431\u043E\u0440\u043A\u0443.",
  onboardingLater: "\u041D\u0430\u0441\u0442\u0440\u043E\u0438\u0442\u044C \u043F\u043E\u0437\u0436\u0435",
  onboardingSave: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0438 \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C",
  onboardingSaving: "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435\u2026",
  keyRequired: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043A\u043B\u044E\u0447 API, \u0447\u0442\u043E\u0431\u044B \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C."
};
var pt = {
  nav: "Modelos",
  deepSeekAccount: "DeepSeek Conta",
  title: "Modelos",
  intro: "Insira suas chaves API para usar modelos dos seguintes fornecedores.",
  edit: "Editar",
  editProvider: "Editar {provider}",
  remove: "Excluir",
  removeProvider: "Excluir {provider}",
  deleteTitle: "Excluir {provider}?",
  deleteDescription: "Excluir {provider} remove sua configura\xE7\xE3o. Qualquer credencial usada \xE9 gerenciada em outro lugar e ser\xE1 mantida.",
  deleteDescriptionWithCredential: "A exclus\xE3o de {provider} remove sua configura\xE7\xE3o e a chave API armazenada.",
  deleteConfirm: "Excluir {provider}",
  deleting: "Excluindo {provider}\u2026",
  add: "Adicionar provedor de modelo",
  addMode: "Como adicionar",
  addCatalog: "Provedor de modelo terceirizado",
  addCustom: "Modelo personalizado API",
  addCatalogHint: "Escolha OpenAI, Anthropic, Kimi ou outro provedor no cat\xE1logo integrado e insira sua chave API.",
  addCustomHint: "Conecte um retransmissor, um servidor auto-hospedado ou qualquer outro endpoint compat\xEDvel com OpenAI, Anthropic ou Gemini por meio de URL, protocolo e modelos b\xE1sicos.",
  addCatalogExhausted: "Cada provedor de cat\xE1logo j\xE1 est\xE1 configurado.",
  addCustomUnavailable: "Nenhum protocolo API est\xE1 dispon\xEDvel para declara\xE7\xE3o.",
  provider: "Provedor",
  close: "Fechar",
  cancel: "Cancelar",
  apply: "Aplicar",
  applying: "Aplicando\u2026",
  savedProvider: "Salvo {provider}.",
  credentialConfigured: "API chave configurada",
  credentialMissing: "API chave faltando",
  accountSignedIn: "Conectado",
  readOnly: "O documento de configura\xE7\xF5es \xE9 somente leitura nesta implanta\xE7\xE3o.",
  loadFailed: "Falha ao carregar o diret\xF3rio do provedor",
  conflict: "Outra pessoa alterou essas configura\xE7\xF5es enquanto este cart\xE3o estava aberto. Feche-o e abra-o novamente para editar os valores atuais.",
  modelsGuide: "Guia de configura\xE7\xE3o de modelos",
  modelsGuideUrl: "https://deepseek-harness.github.io/deepseek-harness/en/guide/providers",
  retry: "Tentar novamente",
  keyInput: "API chave",
  keyReveal: "Mostrar segredo",
  keyHide: "Ocultar segredo",
  keyPlaceholder: "Insira sua chave API",
  keyReplacementPlaceholder: "Insira uma nova chave de API",
  keyReplace: "Substituir chave de API",
  keyClear: "Limpar chave de API",
  keyPlaceholderFallback: "Deixe em branco para usar env como autentica\xE7\xE3o ({hint})",
  keyRemovePending: "Aplique para limpar a chave API salva e usar a autentica\xE7\xE3o do ambiente.",
  keyRemoveApplied: "Chave apagada. Aplique novamente para concluir as configura\xE7\xF5es; a exclus\xE3o n\xE3o pode ser desfeita.",
  keyFallbackMissing: "Env var n\xE3o detectado. Insira uma chave API ou configure {hint} em seu ambiente.",
  keyFallbackDetected: "Vari\xE1vel de ambiente detectada. ({hint})",
  keyFallbackDetectedHidden: "Vari\xE1vel de ambiente detectada.",
  keyFallbackUnchecked: "O status da credencial ambiental n\xE3o foi confirmado.",
  keyHelp: "As credenciais salvas s\xE3o usadas primeiro. Fallbacks de ambiente mostrados aqui, em ordem: {env}. As fontes s\xE3o o ambiente de inicializa\xE7\xE3o, $cwd/.env e, em seguida, $DSH_HOME/.env.",
  authHelp: "Detalhes de autentica\xE7\xE3o",
  customized: "Configura\xE7\xF5es avan\xE7adas",
  baseUrl: "URL base",
  baseUrlDefault: "Nenhum endpoint padr\xE3o",
  baseUrlEnvironment: "Configura\xE7\xE3o do endpoint do provedor: {env}",
  baseUrlConfigured: "Endpoint configurado pelo provedor",
  baseUrlPlaceholder: "{url}",
  deepSeekBaseUrl: "https://api.deepseek.com/anthropic (padr\xE3o para usar DEEPSEEK_BASE_URL)",
  deepSeekEndpointHint: "Use um endpoint API compat\xEDvel com Anthropic Messages.",
  retryPolicy: "Pol\xEDtica de novas tentativas",
  retryModeDefault: "Padr\xE3o ({mode})",
  retryModeNormal: "Erros transit\xF3rios",
  retryModeAlways: "Todos os erros",
  retryAlwaysHint: "As solicita\xE7\xF5es com falha s\xE3o repetidas at\xE9 terem sucesso ou at\xE9 o turno ser interrompido.",
  retryMaxRetries: "M\xE1x. de novas tentativas",
  retryCodes: "C\xF3digos de erro",
  retryCodeEmptyResponse: "Resposta vazia",
  retryCodeInvalidToolArguments: "Argumentos de ferramenta inv\xE1lidos",
  retryCodeRateLimit: "Limite de taxa",
  retryCodeServer: "Erro do servidor",
  retryCodeTimeout: "Tempo esgotado",
  retryCodeTransport: "Erro de rede",
  retryCodeStreamClosed: "Fluxo encerrado cedo",
  retryCodeMalformedResponse: "Resposta malformada",
  retryCodeQuota: "Cota esgotada",
  retryCodeCustom: "C\xF3digo de erro personalizado",
  retryCodeAdd: "Adicionar",
  retryInitialDelay: "Atraso inicial (ms)",
  retryMaxDelay: "Atraso m\xE1ximo (ms)",
  retryJitter: "Propor\xE7\xE3o de jitter",
  retryBackoff: "Backoff",
  retryValueNumber: "Insira um n\xFAmero.",
  retryValueInteger: "Insira um n\xFAmero inteiro.",
  retryValuePositive: "Deve ser maior que 0.",
  retryValueMin: "Deve ser no m\xEDnimo {min}.",
  retryValueMax: "Deve ser no m\xE1ximo {max}.",
  retryCodesInvalid: "Os c\xF3digos de erro devem ser texto n\xE3o vazio.",
  retryCodesDuplicate: "Cada c\xF3digo de erro s\xF3 pode aparecer uma vez.",
  retryDelayOrder: "O atraso inicial n\xE3o pode exceder o atraso m\xE1ximo.",
  models: "Modelos",
  modelsInherited: "Todos os modelos do cat\xE1logo integrado est\xE3o em uso. Depois de escolher ou adicionar modelos, s\xF3 os da lista s\xE3o oferecidos.",
  modelsCustomized: "Personalizado",
  resetModels: "Restaurar padr\xF5es",
  model: "Modelo",
  modelId: "ID do modelo",
  modelName: "Nome de exibi\xE7\xE3o",
  modelNamePlaceholder: "Usa o ID do modelo quando vazio",
  contextWindow: "Janela de contexto",
  contextWindowPlaceholder: "Usa o padr\xE3o do provedor",
  maxTokens: "M\xE1ximo de tokens de sa\xEDda",
  maxTokensPlaceholder: "Usa o padr\xE3o do provedor",
  modelAdvanced: "Op\xE7\xF5es de modelo",
  modelInputTypes: "Tipos de entrada",
  modelInputText: "Texto",
  modelInputImage: "Imagem",
  modelReasoning: "N\xEDveis de racioc\xEDnio",
  modelReasoningLevel: "N\xEDvel",
  modelReasoningValue: "valor API",
  modelReasoningHelp: "Sobre n\xEDveis de racioc\xEDnio",
  modelReasoningHelpText: "O valor da API \xE9 enviado no campo de esfor\xE7o de racioc\xEDnio da solicita\xE7\xE3o, como reasoning_effort da OpenAI. Por padr\xE3o, usa-se o nome do n\xEDvel; se a documenta\xE7\xE3o da API do provedor do modelo especificar outro valor, use-o. Adicione Desativado apenas se o modelo puder desligar o racioc\xEDnio; ele n\xE3o exige valor, e qualquer valor j\xE1 salvo na configura\xE7\xE3o \xE9 mantido e enviado.",
  modelReasoningNeedsLevel: "Adicione pelo menos um n\xEDvel al\xE9m de Desativado ou desative os n\xEDveis de racioc\xEDnio.",
  modelReasoningValueRequired: "Cada n\xEDvel al\xE9m de Desligado precisa de um valor API e nenhum valor pode ficar vazio.",
  modelReasoningLevelsOnly: "Este protocolo de API aceita apenas os n\xEDveis minimal, low, medium, high e xhigh, cada um com o nome do n\xEDvel como valor da API. Altere ou remova os outros n\xEDveis.",
  modelReasoningAdd: "Adicionar n\xEDvel",
  modelReasoningRemove: "Excluir n\xEDvel",
  modelReasoningOffValuePlaceholder: "Desativa o racioc\xEDnio",
  addModel: "Adicionar modelo",
  removeModel: "Excluir modelo",
  modelsEmpty: "Nenhum modelo ser\xE1 mostrado no seletor. IDs n\xE3o listados ainda podem ser enviados diretamente.",
  keyBlank: "Insira a chave API ou deixe o campo vazio para manter a chave armazenada.",
  keyBlankNew: "Insira a chave API ou deixe o campo vazio se este provedor autenticar de outra forma.",
  keyIllegalCharacters: "Esta chave API n\xE3o est\xE1 em um formato v\xE1lido. Por favor, verifique.",
  modelIdRequired: "O ID do modelo \xE9 obrigat\xF3rio.",
  modelIdDuplicate: "O ID do modelo deve ser exclusivo.",
  modelNameInvalid: "O nome de exibi\xE7\xE3o n\xE3o pode ficar vazio.",
  modelContextInvalid: "A janela de contexto deve ter uma contagem positiva, como 131072, 256K ou 1M.",
  modelMaxTokensInvalid: "Os tokens de sa\xEDda m\xE1ximos devem ter uma contagem positiva, como 8192, 64K ou 1M.",
  advancedHint: "Outros campos residem em cordis.patch.yml; edite essa se\xE7\xE3o diretamente.",
  modelCapacityInvalid: "Uma capacidade deve ser um n\xFAmero, opcionalmente com o sufixo K ou M.",
  modelDuplicate: "Cada ID de modelo pode aparecer uma vez.",
  fetchModels: "Buscar modelos dispon\xEDveis",
  fetching: "Perguntando ao provedor\u2026",
  fetchNeedsBaseUrl: "Insira o URL base primeiro e depois busque.",
  fetchEmpty: "O fornecedor n\xE3o listou nenhum modelo. Adicione-os manualmente.",
  fetchTitle: "Escolha modelos",
  fetchDescription: "Estes s\xE3o os modelos que este fornecedor tem dispon\xEDveis. Os modelos verificados comp\xF5em a lista.",
  fetchSearch: "Pesquisar modelos",
  fetchNoMatches: "N\xE3o h\xE1 modelos correspondentes.",
  fetchSelectAll: "Selecionar tudo",
  fetchDeselectAll: "Desmarcar tudo",
  fetchAdopt: "Lista de atualiza\xE7\xE3o",
  fetchKeepOne: "Mantenha pelo menos um modelo verificado.",
  customTag: "Personalizado",
  customRoute: "ID do provedor",
  customRouteHint: "Identificador min\xFAsculo, come\xE7ando com uma letra, que nomeia exclusivamente esse provedor nas solicita\xE7\xF5es e como seu nome de credencial.",
  customRouteInvalid: "Comece com uma letra min\xFAscula; em seguida, letras min\xFAsculas, d\xEDgitos e travess\xF5es.",
  customRouteTaken: "Um provedor j\xE1 usa esse ID.",
  customDisplayName: "Nome de exibi\xE7\xE3o",
  customApi: "API protocolo",
  customApiUnset: "N\xE3o selecionado",
  protocolOpenAiCompletions: "Conclus\xF5es do bate-papo OpenAI",
  protocolOpenAiResponses: "Respostas OpenAI",
  protocolAnthropicMessages: "Mensagens Antr\xF3picas",
  protocolGemini: "Gemini API",
  customNeedsBaseUrl: "Um provedor personalizado precisa de um URL base.",
  customBaseUrlInvalid: "Insira um URL HTTP ou HTTPS v\xE1lido.",
  customNeedsModels: "Um provedor personalizado precisa de pelo menos um modelo.",
  customBaseUrlPlaceholder: "https://gateway.example/v1",
  customAnthropicBaseUrlPlaceholder: "https://gateway.example",
  customGeminiBaseUrlPlaceholder: "https://gateway.example/v1beta",
  settingsPathUnresolvable: "caminho de configura\xE7\xF5es insol\xFAveis",
  create: "Criar provedor",
  creating: "Criando\u2026",
  welcomeTitle: "Aviso de visualiza\xE7\xE3o",
  welcomeBody: "DeepSeek Harness 0.2 ainda est\xE1 em vers\xE3o pr\xE9via e muitas \xE1reas precisam de melhorias e refinamentos cont\xEDnuos. Agradecemos coment\xE1rios e sugest\xF5es de todos os desenvolvedores e usu\xE1rios. O novo aplicativo de desktop agora \xE9 direcionado a uma ampla gama de usu\xE1rios, enquanto recursos avan\xE7ados relacionados ao desenvolvedor podem ser habilitados nas configura\xE7\xF5es. Espera-se que os recursos do produto e as APIs de plug-in do DeepSeek Harness continuem com r\xE1pida itera\xE7\xE3o e evolu\xE7\xE3o e se estabilizem gradualmente ao longo do tempo.\n\nEsperamos explorar os limites da intelig\xEAncia junto com usu\xE1rios e desenvolvedores em todo o mundo, desenvolvendo uma infraestrutura de c\xF3digo aberto, reutiliz\xE1vel e combin\xE1vel. Convidamos todos a dar vida \xE0s suas ideias com DeepSeek Harness e participar da comunidade para enriquecer o ecossistema de plug-ins.",
  welcomeContinue: "Continuar",
  welcomeError: "A confirma\xE7\xE3o n\xE3o p\xF4de ser salva. Por favor, tente novamente.",
  onboardingTitle: "Adicione uma chave API para come\xE7ar",
  onboardingDescription: "Configure o provedor DeepSeek oficial para come\xE7ar a compilar.",
  onboardingLater: "Configurar mais tarde",
  onboardingSave: "Salvar e continuar",
  onboardingSaving: "Salvando\u2026",
  keyRequired: "Insira uma chave de API para continuar."
};

// src/client/aliyun-models.module.css
var aliyun_models_default = {
  card: "aliyun_models_card",
  switchRow: "aliyun_models_switchRow"
};

// src/client/operations.ts
function createModelsOperations(ctx) {
  return {
    storeCredential: async (ref, value) => {
      const response = await ctx.remote.credentials.set(ref, value);
      return response.ok ? void 0 : response.error.message;
    },
    removeCredential: async (ref) => {
      const response = await ctx.remote.credentials.unset(ref);
      return response.ok ? void 0 : response.error.message;
    },
    writeSettings: async (ns, ops, expectedRevision) => {
      const response = await ctx.remote.settings.mutate(ns, ops, expectedRevision);
      if (response.ok) return { kind: "written", view: response.value };
      const { code, message } = response.error;
      return code === "settings/conflict" ? { kind: "conflict", message } : { kind: "refused", message };
    },
    discoverModels: async (settingsNs, request) => {
      const response = await ctx.remote.llm.discoverModels(settingsNs, request);
      return response.ok ? { kind: "found", models: response.value } : { kind: "refused", message: response.error.message };
    }
  };
}

// src/client/router-copy.ts
var zh2 = {
  ossHeading: "\u72EC\u7ACB\u9644\u4EF6\u5B58\u50A8\uFF08OSS\uFF09",
  ossEnable: "\u542F\u7528\u72EC\u7ACB\u9644\u4EF6\u5B58\u50A8\uFF08OSS\uFF09",
  ossDescription: "\u5173\u95ED\u65F6\u56FE\u7247\u4EE5 base64 \u5185\u8054\u5230\u6A21\u578B\u8BF7\u6C42\uFF1B\u5F00\u542F\u65F6\u5148\u4E0A\u4F20\u5230\u4F60\u7684\u79C1\u6709 OSS\uFF0C\u518D\u628A\u77ED\u65F6\u6709\u6548\u7684\u9884\u7B7E\u540D URL \u4EA4\u7ED9\u6A21\u578B\u3002",
  ossBucket: "OSS Bucket",
  ossEndpoint: "OSS Endpoint\uFF08\u5730\u57DF\u8282\u70B9\uFF09",
  ossPrefix: "\u5BF9\u8C61\u524D\u7F00",
  ossTtl: "\u9884\u7B7E\u540D URL \u6709\u6548\u671F\uFF08\u79D2\uFF09",
  ossAccessId: "\u4E13\u7528 AccessKey ID",
  ossAccessSecret: "\u4E13\u7528 AccessKey Secret",
  ossAccessIdPlaceholder: "\u8F93\u5165\u4E13\u7528 AccessKey ID",
  ossAccessSecretPlaceholder: "\u8F93\u5165\u4E13\u7528 AccessKey Secret",
  ossSavedKeep: "\u5DF2\u4FDD\u5B58\uFF0C\u7559\u7A7A\u8868\u793A\u4FDD\u6301\u4E0D\u53D8",
  ossCredHint: "\u586B\u5199\u4E13\u7528 AccessKey ID \u548C Secret \u540E\u4FDD\u5B58\uFF0C\u4F1A\u5B58\u5165\u51ED\u636E\u5F15\u7528 {id} \u4E0E {secret} \u5E76\u5207\u6362\u4E3A\u4E13\u7528\u51ED\u636E\uFF1B\u7559\u7A7A\u6CBF\u7528\u5F53\u524D\u5F15\u7528\u3002\u5DF2\u4FDD\u5B58\u7684\u5BC6\u94A5\u4E0D\u4F1A\u663E\u793A\u3002",
  ossPairError: "\u8BF7\u540C\u65F6\u586B\u5199\u4E13\u7528 AccessKey ID \u548C AccessKey Secret\uFF0C\u6216\u4E24\u8005\u90FD\u7559\u7A7A\u4EE5\u6CBF\u7528\u5DF2\u4FDD\u5B58\u7684\u51ED\u636E\u3002",
  ossMissingError: "\u72EC\u7ACB\u9644\u4EF6\u5B58\u50A8\u5DF2\u542F\u7528\uFF0C\u4F46 OSS \u51ED\u636E\u5C1A\u672A\u914D\u7F6E\u3002\u8BF7\u586B\u5199\u4E13\u7528 AccessKey ID \u548C AccessKey Secret\uFF0C\u6216\u5173\u95ED\u8BE5\u5F00\u5173\u4F7F\u7528\u5185\u8054 base64\u3002",
  ossNeedsFields: "\u542F\u7528\u72EC\u7ACB\u9644\u4EF6\u5B58\u50A8\u65F6\uFF0C\u8BF7\u586B\u5199 OSS Bucket\u3001Endpoint \u548C\u6709\u6548\u7684\u9884\u7B7E\u540D URL \u6709\u6548\u671F\uFF08\u6B63\u6574\u6570\u79D2\uFF09\u3002",
  saved: "\u5DF2\u4FDD\u5B58\u5E76\u7ACB\u5373\u751F\u6548\u3002",
  savedAdd: "\u5DF2\u4FDD\u5B58\u5E76\u7ACB\u5373\u751F\u6548\u3002",
  credentialSaveFailed: "\u4FDD\u5B58\u51ED\u636E\u5931\u8D25\uFF1A{message}",
  credentialRemoveFailed: "\u6E05\u9664\u51ED\u636E\u5931\u8D25\uFF1A{message}",
  saveRefused: "\u4FDD\u5B58\u914D\u7F6E\u5931\u8D25\uFF1AHost \u62D2\u7EDD\u4E86\u5199\u5165\uFF0C\u8BF7\u68C0\u67E5\u5B57\u6BB5\u503C\u540E\u91CD\u8BD5\u3002",
  saveFailed: "\u4FDD\u5B58\u5931\u8D25\uFF1A{message}",
  discardChanges: "\u653E\u5F03\u66F4\u6539",
  protocolUnsupported: "\u5F53\u524D\u9002\u914D\u5668\u4EC5\u652F\u6301 OpenAI Responses \u534F\u8BAE\u3002",
  loadingConfiguration: "\u6B63\u5728\u8BFB\u53D6 Model Router \u914D\u7F6E\u2026",
  unavailableConfiguration: "\u5F53\u524D\u9875\u9762\u6CA1\u6709\u63D0\u4F9B llm-aliyun-model-router \u7684\u8BBE\u7F6E\u547D\u540D\u7A7A\u95F4\u3002"
};
var en2 = {
  ossHeading: "Attachment storage (OSS)",
  ossEnable: "Use dedicated OSS attachment storage",
  ossDescription: "Off: images are sent inline as base64 data URLs. On: images are uploaded to your private OSS bucket and a short-lived presigned GET URL is sent to the model.",
  ossBucket: "OSS bucket",
  ossEndpoint: "OSS endpoint",
  ossPrefix: "Object key prefix",
  ossTtl: "Presigned URL TTL (seconds)",
  ossAccessId: "Dedicated AccessKey ID",
  ossAccessSecret: "Dedicated AccessKey Secret",
  ossAccessIdPlaceholder: "Enter the dedicated AccessKey ID",
  ossAccessSecretPlaceholder: "Enter the dedicated AccessKey Secret",
  ossSavedKeep: "Saved; leave blank to keep it",
  ossCredHint: "Saving a dedicated AccessKey ID and Secret stores them under {id} and {secret} and switches to them. Leave both blank to keep the current references. Saved secrets are never shown.",
  ossPairError: "Enter both the dedicated AccessKey ID and AccessKey Secret, or leave both blank to keep the saved credentials.",
  ossMissingError: "OSS storage is enabled but its credentials are not configured. Enter the dedicated AccessKey ID and Secret, or turn the switch off to use inline base64.",
  ossNeedsFields: "Enter an OSS bucket, endpoint and a positive whole number of seconds for the presigned URL TTL.",
  saved: "Saved and applied.",
  savedAdd: "Saved and applied.",
  credentialSaveFailed: "Could not save the credential: {message}",
  credentialRemoveFailed: "Could not clear the credential: {message}",
  saveRefused: "Could not save: the Host refused the write. Check the fields and try again.",
  saveFailed: "Could not save: {message}",
  discardChanges: "Discard changes",
  protocolUnsupported: "This adapter supports only the OpenAI Responses protocol.",
  loadingConfiguration: "Reading the Model Router configuration\u2026",
  unavailableConfiguration: "This page does not expose the llm-aliyun-model-router settings namespace."
};
var EXTRA = { zh: zh2, en: en2 };

// src/client/router.tsx
var import_jsx_runtime10 = require("react/jsx-runtime");
var NS = "llm-aliyun-model-router";
var LOCALE_NS = "llm-aliyun-model-router";
var ROUTE = "aliyun-model-router";
var DEFAULT_BASE_URL = "https://model-router.edu-aliyun.com/v1";
var DEFAULT_DISPLAY_NAME = "\u963F\u91CC\u4E91 Model Router";
var DEFAULT_API_KEY_REF = "ALIYUN_MODEL_ROUTER_API_KEY";
var DEFAULT_OSS_ID_REF = "ALIYUN_MODEL_ROUTER_OSS_ACCESS_KEY_ID";
var DEFAULT_OSS_SECRET_REF = "ALIYUN_MODEL_ROUTER_OSS_ACCESS_KEY_SECRET";
var OPENAI_RESPONSES = "openai-responses";
var DEFAULT_OSS_BUCKET = "model-router";
var DEFAULT_OSS_ENDPOINT = "oss-cn-beijing.aliyuncs.com";
var DEFAULT_OSS_PREFIX = "dsh/";
var DEFAULT_OSS_TTL = 300;
var REASONING_LEVELS = ["off", "minimal", "low", "medium", "high", "xhigh", "max"];
var DEFAULT_REASONING_EFFORTS = { low: "low", high: "high", max: "max" };
var isRecord2 = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
var clone = (value) => JSON.parse(JSON.stringify(value));
var textOf4 = (value, fallback) => typeof value === "string" && value.trim().length > 0 ? value : fallback;
function normalizeReasoningEfforts(value) {
  if (value === false) return false;
  if (Array.isArray(value)) {
    const levels = value.filter((entry) => typeof entry === "string" && entry.length > 0);
    if (levels.length === 0) return false;
    return Object.fromEntries(levels.map((level) => [level, level]));
  }
  if (isRecord2(value)) return clone(value);
  if (value === void 0 || value === null) return { ...DEFAULT_REASONING_EFFORTS };
  return value;
}
function normalizeModel(model) {
  if (!isRecord2(model)) return {};
  const id = typeof model.id === "string" ? model.id.trim() : "";
  const currentName = typeof model.name === "string" ? model.name.trim() : "";
  const name = id.length === 0 || currentName.length > 0 && currentName !== id ? model.name : displayNameOfModel(id, void 0);
  const normalized = { ...clone(model), reasoningEfforts: normalizeReasoningEfforts(model.reasoningEfforts) };
  if (name !== void 0 && name !== normalized.name) normalized.name = name;
  return normalized;
}
function draftFrom(profile) {
  if (!isRecord2(profile)) {
    return {
      displayName: DEFAULT_DISPLAY_NAME,
      baseURL: DEFAULT_BASE_URL,
      api: OPENAI_RESPONSES,
      apiKeyEnv: DEFAULT_API_KEY_REF,
      models: [],
      oss: {
        enabled: false,
        bucket: DEFAULT_OSS_BUCKET,
        endpoint: DEFAULT_OSS_ENDPOINT,
        keyPrefix: DEFAULT_OSS_PREFIX,
        urlTtlSeconds: DEFAULT_OSS_TTL,
        accessKeyIdEnv: DEFAULT_OSS_ID_REF,
        accessKeySecretEnv: DEFAULT_OSS_SECRET_REF
      }
    };
  }
  const oss = isRecord2(profile.oss) ? profile.oss : {};
  const ttl = Number(oss.urlTtlSeconds);
  return {
    ...clone(profile),
    displayName: textOf4(profile.displayName, DEFAULT_DISPLAY_NAME),
    baseURL: textOf4(profile.baseURL, DEFAULT_BASE_URL),
    api: typeof profile.api === "string" ? profile.api : OPENAI_RESPONSES,
    apiKeyEnv: textOf4(profile.apiKeyEnv, DEFAULT_API_KEY_REF),
    models: Array.isArray(profile.models) ? profile.models.map(normalizeModel) : [],
    oss: {
      ...clone(oss),
      enabled: oss.enabled === true,
      bucket: textOf4(oss.bucket, DEFAULT_OSS_BUCKET),
      endpoint: textOf4(oss.endpoint, DEFAULT_OSS_ENDPOINT),
      keyPrefix: typeof oss.keyPrefix === "string" ? oss.keyPrefix : DEFAULT_OSS_PREFIX,
      urlTtlSeconds: Number.isFinite(ttl) && ttl > 0 ? ttl : DEFAULT_OSS_TTL,
      accessKeyIdEnv: textOf4(oss.accessKeyIdEnv, DEFAULT_OSS_ID_REF),
      accessKeySecretEnv: textOf4(oss.accessKeySecretEnv, DEFAULT_OSS_SECRET_REF)
    }
  };
}
function normalizeBaseURL(input) {
  return String(input ?? "").trim().replace(/\/+$/, "");
}
function validBaseURL(input) {
  try {
    const url = new URL(input);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}
function normalizeEndpoint(input) {
  return String(input ?? "").trim().replace(/^https?:\/\//, "").replace(/\/+$/, "");
}
function useLocaleRevision(locale) {
  const [, force] = (0, import_react11.useState)(0);
  (0, import_react11.useEffect)(() => locale.subscribe(() => {
    force((n) => n + 1);
  }), [locale]);
}
function RouterCard(props, services) {
  const { form, operations, credentials, locale, t, tModel } = services;
  useLocaleRevision(locale);
  const provider = props.provider;
  const [snap, setSnap] = (0, import_react11.useState)(() => form.getSnapshot());
  (0, import_react11.useEffect)(() => {
    const read = () => {
      setSnap(form.getSnapshot());
    };
    read();
    return form.subscribe(read);
  }, [form]);
  const [describeSnap, setDescribeSnap] = (0, import_react11.useState)(() => services.describe().getSnapshot());
  (0, import_react11.useEffect)(() => {
    const face = services.describe();
    const read = () => {
      setDescribeSnap(face.getSnapshot());
    };
    read();
    void face.ensure?.();
    return face.subscribe(read);
  }, [services]);
  const profile = snap.value?.profile;
  const profileSig = profile === void 0 ? "\u2205" : JSON.stringify(profile);
  const [draft, setDraft] = (0, import_react11.useState)(() => draftFrom(snap.value?.profile));
  const lastSig = (0, import_react11.useRef)(profileSig);
  (0, import_react11.useEffect)(() => {
    if (lastSig.current === profileSig) return;
    lastSig.current = profileSig;
    setDraft(draftFrom(profile));
  }, [profileSig]);
  const [keyText, setKeyText] = (0, import_react11.useState)("");
  const [keyRemoval, setKeyRemoval] = (0, import_react11.useState)(void 0);
  const [keySession, setKeySession] = (0, import_react11.useState)(0);
  const [ossIdText, setOssIdText] = (0, import_react11.useState)("");
  const [ossSecretText, setOssSecretText] = (0, import_react11.useState)("");
  const [cred, setCred] = (0, import_react11.useState)({});
  const [described, setDescribed] = (0, import_react11.useState)(false);
  const [busy, setBusy] = (0, import_react11.useState)(false);
  const [listBusy, setListBusy] = (0, import_react11.useState)(false);
  const [advancedOpen, setAdvancedOpen] = (0, import_react11.useState)(false);
  const [attempt, setAttempt] = (0, import_react11.useState)(0);
  const [failure, setFailure] = (0, import_react11.useState)(void 0);
  const [saved, setSaved] = (0, import_react11.useState)(false);
  const [apiError, setApiError] = (0, import_react11.useState)(void 0);
  const [urlError, setUrlError] = (0, import_react11.useState)(void 0);
  const [modelsError, setModelsError] = (0, import_react11.useState)(void 0);
  const [ossFieldsError, setOssFieldsError] = (0, import_react11.useState)(void 0);
  const [ossCredsError, setOssCredsError] = (0, import_react11.useState)(void 0);
  const card = useInvalidFocus(attempt);
  const [editingRow, setEditingRow] = (0, import_react11.useState)(true);
  (0, import_react11.useLayoutEffect)(() => {
    const node = card.current;
    const row = node?.closest("li") ?? null;
    if (node === null || row === null) return;
    const read = () => {
      const names = Array.from(row.classList);
      setEditingRow(names.some((name) => name.includes("rowCardOpen") || name.includes("setupCard")));
    };
    read();
    const observer = new MutationObserver(read);
    observer.observe(row, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, [snap.status]);
  (0, import_react11.useEffect)(() => {
    if (!editingRow) setSaved(false);
  }, [editingRow]);
  const namespaceView = describeSnap?.view?.namespaces?.find((ns) => ns.ns === NS);
  const schemaRoot = (0, import_react11.useMemo)(() => {
    if (namespaceView?.schema === void 0) return void 0;
    try {
      return services.schema.rehydrate(namespaceView.schema);
    } catch {
      return void 0;
    }
  }, [namespaceView?.schema, services]);
  const retryNode = (0, import_react11.useMemo)(() => {
    if (schemaRoot === void 0) return void 0;
    const rootNode = schemaRoot;
    const profileNode = rootNode.dict?.["profile"];
    const profileObject = profileNode?.type === "object" ? profileNode : profileNode?.type === "union" ? profileNode.list?.find((branch) => branch?.type === "object") : void 0;
    return profileObject === void 0 ? void 0 : services.schema.nodeAtPath(profileObject, ["retryPolicy"]);
  }, [schemaRoot, services]);
  const retryDefaults = (0, import_react11.useMemo)(
    () => retryNode === void 0 ? void 0 : retryPolicyDefaults(
      services.schema,
      retryNode,
      services.schema.getPath(namespaceView?.base, ["profile", "retryPolicy"])
    ),
    [retryNode, services, namespaceView?.base]
  );
  const retryFailure = retryNode === void 0 || retryDefaults === void 0 ? void 0 : retryPolicyFailure(services.schema, retryNode, services.schema.getPath(draft, ["retryPolicy"]), retryDefaults, tModel);
  const setRetryPolicy = (0, import_react11.useCallback)((next) => {
    setDraft((prev) => {
      const copy = { ...prev };
      if (next === void 0) delete copy.retryPolicy;
      else copy.retryPolicy = next;
      return copy;
    });
    setSaved(false);
    setFailure(void 0);
  }, []);
  const oss = isRecord2(draft.oss) ? draft.oss : {};
  const ossIdRef = textOf4(oss.accessKeyIdEnv, DEFAULT_OSS_ID_REF);
  const ossSecretRef = textOf4(oss.accessKeySecretEnv, DEFAULT_OSS_SECRET_REF);
  const apiKeyRef = textOf4(draft.apiKeyEnv, DEFAULT_API_KEY_REF);
  const describeList = (0, import_react11.useMemo)(() => {
    const names = [
      apiKeyRef,
      ossIdRef,
      ossSecretRef,
      DEFAULT_API_KEY_REF,
      DEFAULT_OSS_ID_REF,
      DEFAULT_OSS_SECRET_REF
    ].filter((ref) => typeof ref === "string" && ref.length > 0);
    return [...new Set(names)];
  }, [apiKeyRef, ossIdRef, ossSecretRef]);
  const describe = (0, import_react11.useCallback)(async () => {
    try {
      const response = await credentials.describe(describeList);
      if (response?.ok === true && isRecord2(response.value)) {
        setCred(response.value);
        setDescribed(true);
        return;
      }
      setDescribed(true);
    } catch {
    }
  }, [credentials, describeList]);
  (0, import_react11.useEffect)(() => {
    void describe();
  }, [describe]);
  if (provider?.provider !== ROUTE || provider.settingsNs !== NS) return null;
  if (snap.status === "loading") {
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: ModelsSection_default["advancedHint"], children: t("loadingConfiguration") });
  }
  if (snap.status === "unavailable") {
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: ModelsSection_default["advancedHint"], children: t("unavailableConfiguration") });
  }
  const readOnly = snap.writable === false;
  const disabled = readOnly || busy;
  const models = Array.isArray(draft.models) ? draft.models : [];
  const ossEnabled = oss.enabled === true;
  const keyValue = keyText.trim();
  const trimmedFailure = keyText.length > 0 ? apiKeyFailure(keyText) : void 0;
  const shownKeyError = trimmedFailure === void 0 ? void 0 : tModel(trimmedFailure);
  const apiKeyInfo = cred[apiKeyRef];
  const savedKey = apiKeyInfo?.configured === true && apiKeyInfo.source === "file";
  const envKeyDetected = apiKeyInfo?.configured === true && apiKeyInfo.source !== "file";
  const missingKey = !savedKey && !envKeyDetected;
  const protocol = typeof draft.api === "string" && draft.api.length > 0 ? draft.api : OPENAI_RESPONSES;
  const probeBaseURL = normalizeBaseURL(draft.baseURL);
  const probeBlocked = keyRemoval !== void 0 ? "keyRemovePending" : trimmedFailure;
  const probe = {
    settingsNs: NS,
    provider: ROUTE,
    baseURL: probeBaseURL,
    api: protocol,
    ...keyValue.length === 0 ? {} : { apiKey: keyValue }
  };
  const credentialHint = keyText.length > 0 ? void 0 : keyRemoval !== void 0 ? tModel("keyRemovePending") : savedKey ? void 0 : envKeyDetected ? tModel("keyFallbackDetected").replace("{hint}", () => apiKeyRef) : described ? tModel("keyFallbackMissing").replace("{hint}", () => apiKeyRef) : void 0;
  const keyPlaceholder = savedKey ? tModel("keyReplacementPlaceholder") : envKeyDetected && keyRemoval === void 0 ? tModel("keyPlaceholderFallback").replace("{hint}", () => apiKeyRef) : tModel("keyPlaceholder");
  const keyHintClass = keyRemoval !== void 0 || missingKey ? "notice" : envKeyDetected ? "savedNotice" : "advancedHint";
  const own = (patch) => {
    setDraft((prev) => ({ ...prev, ...patch }));
    setSaved(false);
    setFailure(void 0);
  };
  const setOss = (patch) => {
    setDraft((prev) => ({ ...prev, oss: { ...isRecord2(prev.oss) ? prev.oss : {}, ...patch } }));
    setSaved(false);
    setFailure(void 0);
  };
  const changeModels = (0, import_react11.useCallback)((next) => {
    setDraft((prev) => ({ ...prev, models: next.map(normalizeModel) }));
    setModelsError(void 0);
    setSaved(false);
    setFailure(void 0);
  }, []);
  const clearNotices = () => {
    setSaved(false);
    setFailure(void 0);
    setApiError(void 0);
    setUrlError(void 0);
    setModelsError(void 0);
    setOssFieldsError(void 0);
    setOssCredsError(void 0);
  };
  const closeRowEditor = (0, import_react11.useCallback)(() => {
    const anchor = card.current?.closest('[data-slot="settings.models.provider-card"]');
    const editor = anchor?.nextElementSibling;
    if (!(editor instanceof HTMLElement)) return;
    const button = editor.querySelector('[class*="_editorActions"] button:not(:disabled)');
    button?.click();
  }, []);
  const discard = () => {
    if (busy) return;
    const current = form.getSnapshot();
    lastSig.current = current.value?.profile === void 0 ? "\u2205" : JSON.stringify(current.value?.profile);
    setDraft(draftFrom(current.value?.profile));
    setKeyText("");
    setKeyRemoval(void 0);
    setKeySession((n) => n + 1);
    setOssIdText("");
    setOssSecretText("");
    clearNotices();
    setAttempt(0);
    void describe();
    closeRowEditor();
  };
  const submit = async () => {
    if (busy || readOnly) return;
    clearNotices();
    const baseURL = normalizeBaseURL(draft.baseURL);
    let invalid = false;
    let openAdvanced = false;
    if (protocol !== OPENAI_RESPONSES) {
      setApiError(t("protocolUnsupported"));
      invalid = true;
      openAdvanced = true;
    }
    if (!validBaseURL(baseURL)) {
      setUrlError(tModel("customBaseUrlInvalid"));
      invalid = true;
      openAdvanced = true;
    }
    if (trimmedFailure !== void 0) invalid = true;
    if (retryFailure !== void 0) {
      setFailure(tModel("retryPolicy") + ": " + retryFailure.message);
      invalid = true;
      openAdvanced = true;
    }
    const modelFailure = validateDeepSeekModels(models);
    if (modelFailure !== void 0) {
      setModelsError(`${tModel("model")} ${String(modelFailure.index + 1)}: ${tModel(modelFailure.key)}`);
      invalid = true;
    } else {
      const reasoningFailure = validateReasoningEfforts(models);
      if (reasoningFailure !== void 0) {
        setModelsError(`${tModel("model")} ${String(reasoningFailure.index + 1)}: ${tModel(reasoningFailure.key)}`);
        invalid = true;
      }
    }
    const typedId = ossIdText.trim();
    const typedSecret = ossSecretText.trim();
    const ttl = Number(oss.urlTtlSeconds);
    const bucket = typeof oss.bucket === "string" ? oss.bucket.trim() : "";
    const endpoint = normalizeEndpoint(oss.endpoint);
    const ttlValid = Number.isFinite(ttl) && Number.isInteger(ttl) && ttl > 0;
    if (ossEnabled) {
      if (bucket.length === 0 || endpoint.length === 0 || !ttlValid) {
        setOssFieldsError(t("ossNeedsFields"));
        invalid = true;
        openAdvanced = true;
      }
      if (typedId.length > 0 !== typedSecret.length > 0) {
        setOssCredsError(t("ossPairError"));
        invalid = true;
        openAdvanced = true;
      } else if (typedId.length === 0) {
        const idOk = cred[ossIdRef]?.configured === true;
        const secretOk = cred[ossSecretRef]?.configured === true;
        if (!idOk || !secretOk) {
          setOssCredsError(t("ossMissingError"));
          invalid = true;
          openAdvanced = true;
        }
      }
    }
    if (invalid) {
      setAttempt((n) => n + 1);
      if (openAdvanced) setAdvancedOpen(true);
      return;
    }
    const typedKey = keyText.trim();
    const dedicatedWritten = ossEnabled && typedId.length > 0 && typedSecret.length > 0;
    const next = {
      ...draft,
      displayName: textOf4(draft.displayName, DEFAULT_DISPLAY_NAME),
      baseURL,
      api: protocol,
      apiKeyEnv: apiKeyRef,
      models,
      oss: {
        ...oss,
        enabled: ossEnabled,
        bucket: bucket.length > 0 ? bucket : DEFAULT_OSS_BUCKET,
        endpoint: endpoint.length > 0 ? endpoint : DEFAULT_OSS_ENDPOINT,
        keyPrefix: typeof oss.keyPrefix === "string" ? oss.keyPrefix : DEFAULT_OSS_PREFIX,
        urlTtlSeconds: ttlValid ? Math.floor(ttl) : DEFAULT_OSS_TTL,
        accessKeyIdEnv: dedicatedWritten ? DEFAULT_OSS_ID_REF : ossIdRef,
        accessKeySecretEnv: dedicatedWritten ? DEFAULT_OSS_SECRET_REF : ossSecretRef
      }
    };
    setBusy(true);
    try {
      if (dedicatedWritten) {
        const idStored = await operations.storeCredential(DEFAULT_OSS_ID_REF, typedId);
        if (idStored !== void 0) {
          setFailure(t("credentialSaveFailed", { message: idStored }));
          return;
        }
        const secretStored = await operations.storeCredential(DEFAULT_OSS_SECRET_REF, typedSecret);
        if (secretStored !== void 0) {
          setFailure(t("credentialSaveFailed", { message: secretStored }));
          return;
        }
      }
      const accepted = await form.mutate([{ op: "set", path: ["profile"], value: next }]);
      if (!accepted) {
        setFailure(t("saveRefused"));
        return;
      }
      if (keyRemoval !== void 0) {
        const removed = await operations.removeCredential(keyRemoval);
        if (removed !== void 0) {
          setFailure(t("credentialRemoveFailed", { message: removed }));
          return;
        }
      }
      if (typedKey.length > 0) {
        const stored = await operations.storeCredential(apiKeyRef, typedKey);
        if (stored !== void 0) {
          setFailure(t("credentialSaveFailed", { message: stored }));
          return;
        }
      }
      setDraft(next);
      setKeyText("");
      setKeyRemoval(void 0);
      setKeySession((n) => n + 1);
      setOssIdText("");
      setOssSecretText("");
      setSaved(true);
      setAttempt(0);
      await describe();
      closeRowEditor();
    } catch (error) {
      const message = isRecord2(error) && typeof error.message === "string" ? error.message : String(error);
      setFailure(t("saveFailed", { message }));
    } finally {
      setBusy(false);
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
    "div",
    {
      ref: card,
      className: `${ModelsSection_default["editor"]} ${aliyun_models_default["card"]}`,
      "data-aliyun-model-router-card": "true",
      "data-footer-note": failure !== void 0 || void 0,
      hidden: !editingRow,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: ModelsSection_default["field"], children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: ModelsSection_default["fieldLabel"], children: tModel("keyInput") }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
            ApiKeyInput,
            {
              t: tModel,
              value: keyText,
              saved: savedKey && keyRemoval === void 0 ? {
                masked: apiKeyInfo?.masked,
                ...apiKeyInfo?.writable === true ? { clear: () => {
                  setKeyRemoval(apiKeyRef);
                  setKeyText("");
                  setSaved(false);
                  setFailure(void 0);
                } } : {}
              } : void 0,
              placeholder: keyPlaceholder,
              "aria-label": tModel("keyInput"),
              invalid: shownKeyError !== void 0,
              disabled,
              onChange: (event) => {
                setKeyText(event.target.value);
                if (event.target.value.length > 0) setKeyRemoval(void 0);
                setSaved(false);
                setFailure(void 0);
              }
            },
            keySession
          ),
          credentialHint === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: ModelsSection_default[keyHintClass], children: credentialHint }),
          shownKeyError === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: ModelsSection_default["error"], children: shownKeyError })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
          ModelListEditor,
          {
            models,
            onChange: changeModels,
            attempt,
            listFailure: modelsError,
            probe,
            probeBlocked,
            operations,
            t: tModel,
            disabled,
            onBusyChange: setListBusy,
            defaultInput: ["text", "image"],
            reasoningLevels: [...REASONING_LEVELS]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(FoldSection, { title: tModel("customized"), open: advancedOpen, onToggle: setAdvancedOpen, children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: ModelsSection_default["fieldPair"], children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: ModelsSection_default["field"], children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: ModelsSection_default["fieldLabel"], children: tModel("customApi") }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
                "select",
                {
                  className: `${ModelsSection_default["input"]} ${ModelsSection_default["selectInput"]}`,
                  value: protocol,
                  "aria-label": tModel("customApi"),
                  "aria-invalid": apiError !== void 0 || void 0,
                  disabled,
                  onChange: (event) => {
                    own({ api: event.target.value });
                    setApiError(void 0);
                  },
                  children: [
                    protocol !== OPENAI_RESPONSES ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("option", { value: protocol, disabled: true, children: protocol }) : null,
                    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("option", { value: OPENAI_RESPONSES, children: tModel("protocolOpenAiResponses") })
                  ]
                }
              ),
              apiError === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: ModelsSection_default["error"], children: apiError })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: ModelsSection_default["field"], children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: ModelsSection_default["fieldLabel"], children: tModel("baseUrl") }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
                "input",
                {
                  className: ModelsSection_default["input"],
                  type: "text",
                  value: typeof draft.baseURL === "string" ? draft.baseURL : "",
                  placeholder: DEFAULT_BASE_URL,
                  "aria-label": tModel("baseUrl"),
                  "aria-invalid": urlError !== void 0 || void 0,
                  disabled,
                  spellCheck: false,
                  autoCapitalize: "off",
                  autoCorrect: "off",
                  onChange: (event) => {
                    own({ baseURL: event.target.value });
                    setUrlError(void 0);
                  }
                }
              ),
              urlError === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: ModelsSection_default["error"], children: urlError })
            ] })
          ] }),
          retryDefaults === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
            RetryPolicyEditor,
            {
              policy: isRecord2(draft.retryPolicy) ? draft.retryPolicy : void 0,
              defaults: retryDefaults,
              failure: retryFailure,
              failureId: `${provider?.provider ?? ROUTE}-retry-failure`,
              t: tModel,
              disabled,
              onChange: setRetryPolicy
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: ModelsSection_default["field"], children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: aliyun_models_default["switchRow"], children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: ModelsSection_default["fieldLabel"], children: t("ossHeading") }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
                import_client9.Switch,
                {
                  checked: ossEnabled,
                  label: t("ossEnable"),
                  disabled,
                  onChange: (next) => {
                    setOss({ enabled: next });
                    setOssFieldsError(void 0);
                    setOssCredsError(void 0);
                  }
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: ModelsSection_default["advancedHint"], children: t("ossDescription") })
          ] }),
          ossEnabled ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: ModelsSection_default["fieldPair"], children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: ModelsSection_default["field"], children: [
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: ModelsSection_default["fieldLabel"], children: t("ossBucket") }),
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
                  "input",
                  {
                    className: ModelsSection_default["input"],
                    type: "text",
                    value: typeof oss.bucket === "string" ? oss.bucket : "",
                    placeholder: DEFAULT_OSS_BUCKET,
                    "aria-label": t("ossBucket"),
                    "aria-invalid": ossFieldsError !== void 0 || void 0,
                    disabled,
                    spellCheck: false,
                    onChange: (event) => {
                      setOss({ bucket: event.target.value });
                      setOssFieldsError(void 0);
                    }
                  }
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: ModelsSection_default["field"], children: [
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: ModelsSection_default["fieldLabel"], children: t("ossEndpoint") }),
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
                  "input",
                  {
                    className: ModelsSection_default["input"],
                    type: "text",
                    value: typeof oss.endpoint === "string" ? oss.endpoint : "",
                    placeholder: DEFAULT_OSS_ENDPOINT,
                    "aria-label": t("ossEndpoint"),
                    "aria-invalid": ossFieldsError !== void 0 || void 0,
                    disabled,
                    spellCheck: false,
                    onChange: (event) => {
                      setOss({ endpoint: event.target.value });
                      setOssFieldsError(void 0);
                    }
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: ModelsSection_default["fieldPair"], children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: ModelsSection_default["field"], children: [
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: ModelsSection_default["fieldLabel"], children: t("ossPrefix") }),
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
                  "input",
                  {
                    className: ModelsSection_default["input"],
                    type: "text",
                    value: typeof oss.keyPrefix === "string" ? oss.keyPrefix : "",
                    placeholder: DEFAULT_OSS_PREFIX,
                    "aria-label": t("ossPrefix"),
                    disabled,
                    spellCheck: false,
                    onChange: (event) => {
                      setOss({ keyPrefix: event.target.value });
                    }
                  }
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: ModelsSection_default["field"], children: [
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: ModelsSection_default["fieldLabel"], children: t("ossTtl") }),
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
                  "input",
                  {
                    className: ModelsSection_default["input"],
                    type: "text",
                    inputMode: "numeric",
                    value: oss.urlTtlSeconds === void 0 ? "" : String(oss.urlTtlSeconds),
                    placeholder: String(DEFAULT_OSS_TTL),
                    "aria-label": t("ossTtl"),
                    "aria-invalid": ossFieldsError !== void 0 || void 0,
                    disabled,
                    onChange: (event) => {
                      setOss({ urlTtlSeconds: event.target.value });
                      setOssFieldsError(void 0);
                    }
                  }
                )
              ] })
            ] }),
            ossFieldsError === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: ModelsSection_default["error"], children: ossFieldsError }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: ModelsSection_default["fieldPair"], children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: ModelsSection_default["field"], children: [
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: ModelsSection_default["fieldLabel"], children: t("ossAccessId") }),
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
                  "input",
                  {
                    className: ModelsSection_default["input"],
                    type: "password",
                    value: ossIdText,
                    placeholder: cred[ossIdRef]?.configured === true ? t("ossSavedKeep") : t("ossAccessIdPlaceholder"),
                    "aria-label": t("ossAccessId"),
                    "aria-invalid": ossCredsError !== void 0 || void 0,
                    disabled,
                    autoComplete: "new-password",
                    spellCheck: false,
                    onChange: (event) => {
                      setOssIdText(event.target.value);
                      setOssCredsError(void 0);
                      setSaved(false);
                    }
                  }
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: ModelsSection_default["field"], children: [
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: ModelsSection_default["fieldLabel"], children: t("ossAccessSecret") }),
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
                  "input",
                  {
                    className: ModelsSection_default["input"],
                    type: "password",
                    value: ossSecretText,
                    placeholder: cred[ossSecretRef]?.configured === true ? t("ossSavedKeep") : t("ossAccessSecretPlaceholder"),
                    "aria-label": t("ossAccessSecret"),
                    "aria-invalid": ossCredsError !== void 0 || void 0,
                    disabled,
                    autoComplete: "new-password",
                    spellCheck: false,
                    onChange: (event) => {
                      setOssSecretText(event.target.value);
                      setOssCredsError(void 0);
                      setSaved(false);
                    }
                  }
                )
              ] })
            ] }),
            ossCredsError === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: ModelsSection_default["error"], children: ossCredsError }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: ModelsSection_default["advancedHint"], children: t("ossCredHint", { id: DEFAULT_OSS_ID_REF, secret: DEFAULT_OSS_SECRET_REF }) })
          ] }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
          EditorFooter,
          {
            t: tModel,
            busy,
            sticky: true,
            submitDisabled: readOnly || busy || listBusy,
            submitLabelKey: "apply",
            submitBusyLabelKey: "applying",
            cancelLabelKey: "cancel",
            onCancel: discard,
            onSubmit: () => {
              void submit();
            },
            children: [
              readOnly ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: ModelsSection_default["notice"], children: tModel("readOnly") }) : null,
              failure === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: ModelsSection_default["error"], role: "alert", children: failure }),
              saved && failure === void 0 ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: ModelsSection_default["savedNotice"], role: "status", children: t("saved") }) : null
            ]
          }
        )
      ]
    }
  );
}
var inject = ["slots", "locale", "configForms", "settingsSchema", "remote", "remote.credentials", "remote.llm", "remote.settings"];
var DICTIONARIES = {
  zh: { ...zh, ...EXTRA.zh },
  en: { ...en, ...EXTRA.en },
  ja,
  es,
  fr,
  de,
  ru,
  pt
};
function apply(ctx) {
  ctx.effect(() => ctx.locale.register(LOCALE_NS, DICTIONARIES), "llm-aliyun-model-router: copy dictionaries");
  const t = ctx.locale.bind(LOCALE_NS);
  const form = ctx.configForms.get(NS);
  const operations = createModelsOperations(ctx);
  const services = {
    form,
    operations,
    credentials: ctx.remote.credentials,
    locale: ctx.locale,
    t,
    tModel: t,
    schema: createSettingsSchemaOperations(ctx.settingsSchema),
    describe: () => ctx.configForms.describe()
  };
  ctx.effect(() => ctx.configForms.whileServed([NS], () => ctx.slots.inject("settings.models.provider-card", () => ctx.slots.register({
    name: "settings.models.provider-card",
    key: NS
  }, (props) => RouterCard(props, services)))), "llm-aliyun-model-router: provider settings card");
}

    })(module, module.exports);
    return module.exports;
  },
  meta: () => ({ stylesheets: { "src/client/aliyun-models.module.css": { text: () => "/* src/client/native/ModelsSection.module.css */\n.ModelsSection_section {\n  display: flex;\n  flex-direction: column;\n  gap: 24px;\n  max-width: 720px;\n  color: var(--dsw-alias-label-primary);\n}\n.ModelsSection_title {\n  margin: 0;\n  font-size: 16px;\n  line-height: 24px;\n  font-weight: 500;\n  color: var(--dsw-alias-label-primary);\n}\n.ModelsSection_intro {\n  margin: 0;\n  font-size: 14px;\n  line-height: 22px;\n  color: var(--dsw-alias-label-tertiary);\n}\n.ModelsSection_notice {\n  margin: 0;\n  font-size: 12px;\n  line-height: 18px;\n  color: var(--dsw-alias-state-warn-label);\n}\n.ModelsSection_savedNotice {\n  margin: 0;\n  font-size: 12px;\n  line-height: 18px;\n  color: var(--dsw-alias-state-success-primary);\n}\n.ModelsSection_rows {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.ModelsSection_rowCard {\n  border: 0.5px solid var(--dsw-alias-settings-card-stroke);\n  background: var(--dsw-alias-settings-card-fill);\n  border-radius: var(--dsw-radius-xl);\n  padding: 12px 14px;\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.ModelsSection_rowCardOpen {\n  border-color: transparent;\n  background: var(--dsw-alias-bg-module-platform);\n  padding: 14px 16px;\n}\n.ModelsSection_rowHead {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  min-height: 28px;\n}\n.ModelsSection_rowIdentity {\n  display: inline-flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 2px 6px;\n  min-width: 0;\n}\n.ModelsSection_rowName {\n  font-size: 14px;\n  line-height: 22px;\n  font-weight: 500;\n  color: var(--dsw-alias-label-primary);\n}\n.ModelsSection_rowTag {\n  flex: none;\n  padding: 1px 6px;\n  border: 0.5px solid var(--dsw-alias-border-l3);\n  border-radius: var(--dsw-radius-xs);\n  font-size: 11px;\n  line-height: 16px;\n  color: var(--dsw-alias-label-secondary);\n}\n.ModelsSection_credentialDot {\n  box-sizing: border-box;\n  display: inline-block;\n  flex: none;\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  corner-shape: round;\n}\n.ModelsSection_credentialDotConfigured {\n  background: var(--dsw-alias-state-success-primary);\n}\n.ModelsSection_credentialDotMissing {\n  background: var(--dsw-alias-state-error-primary);\n}\n.ModelsSection_credentialMissing {\n  display: inline-flex;\n  flex: none;\n  align-items: center;\n  gap: 6px;\n  font-size: 12px;\n  line-height: 18px;\n  color: var(--dsw-alias-state-error-primary);\n}\n.ModelsSection_accountStatus {\n  display: inline-flex;\n  flex: none;\n  align-items: center;\n  gap: 6px;\n  font-size: 13px;\n  line-height: 20px;\n  color: var(--dsw-alias-state-success-primary);\n}\n.ModelsSection_rowActions {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  margin-left: auto;\n}\n.ModelsSection_primaryButton,\n.ModelsSection_secondaryButton,\n.ModelsSection_addButton {\n  box-sizing: border-box;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 4px;\n  height: 36px;\n  padding: 0 14px;\n  border: none;\n  border-radius: var(--dsw-radius-md);\n  font: inherit;\n  font-size: 14px;\n  line-height: 22px;\n  cursor: pointer;\n}\n.ModelsSection_primaryButton {\n  background: var(--dsw-alias-button-primary-fill);\n  color: var(--dsw-alias-label-primary-foreground);\n}\n@media (hover: hover) {\n  .ModelsSection_primaryButton:hover:not(:disabled) {\n    background: var(--dsw-alias-button-primary-hover);\n  }\n}\n.ModelsSection_secondaryButton,\n.ModelsSection_addButton {\n  border: 0.5px solid var(--dsw-alias-border-l3);\n  background: transparent;\n  color: var(--dsw-alias-label-primary);\n}\n@media (hover: hover) {\n  .ModelsSection_secondaryButton:hover:not(:disabled),\n  .ModelsSection_addButton:hover:not(:disabled) {\n    background: var(--dsw-alias-interactive-bg-hover);\n  }\n  .ModelsSection_secondaryButton:hover:not(:disabled) {\n    background: var(--dsw-alias-interactive-bg-hover-solid);\n  }\n}\n.ModelsSection_dangerButton {\n  box-sizing: border-box;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  height: 36px;\n  padding: 0 14px;\n  border: none;\n  border-radius: var(--dsw-radius-md);\n  background: transparent;\n  color: var(--dsw-alias-state-error-primary);\n  font: inherit;\n  font-size: 14px;\n  line-height: 22px;\n  cursor: pointer;\n}\n@media (hover: hover) {\n  .ModelsSection_dangerButton:hover:not(:disabled) {\n    background: var(--dsw-alias-interactive-bg-hover-danger);\n  }\n}\n.ModelsSection_rowActions .ModelsSection_secondaryButton,\n.ModelsSection_rowActions .ModelsSection_dangerButton {\n  height: 28px;\n  padding: 0 10px;\n  border-radius: var(--dsw-radius-sm);\n  font-size: 12px;\n  line-height: 18px;\n}\n.ModelsSection_primaryButton:disabled,\n.ModelsSection_secondaryButton:disabled,\n.ModelsSection_dangerButton:disabled,\n.ModelsSection_addButton:disabled,\n.ModelsSection_textAction:disabled,\n.ModelsSection_addModelButton:disabled {\n  opacity: 0.4;\n  cursor: default;\n}\n.ModelsSection_primaryButton:focus-visible,\n.ModelsSection_secondaryButton:focus-visible,\n.ModelsSection_dangerButton:focus-visible,\n.ModelsSection_addButton:focus-visible,\n.ModelsSection_textAction:focus-visible,\n.ModelsSection_addModelButton:focus-visible,\n.ModelsSection_iconButton:focus-visible,\n.ModelsSection_foldToggle:focus-visible,\n.ModelsSection_customizedSummary:focus-visible {\n  outline: none;\n  box-shadow: 0 0 0 2px var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n}\n.ModelsSection_editor {\n  --editor-inset: 16px;\n  --editor-end: 14px;\n  border-radius: var(--dsw-radius-lg);\n  background: var(--dsw-alias-bg-module-platform);\n  padding: 14px 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.ModelsSection_fieldPair {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  align-items: start;\n  gap: 12px;\n}\n.ModelsSection_fieldPair select.ModelsSection_input {\n  max-width: none;\n}\n@media (width <= 560px) {\n  .ModelsSection_fieldPair {\n    grid-template-columns: minmax(0, 1fr);\n  }\n}\n.ModelsSection_editorHeader {\n  display: flex;\n  align-items: baseline;\n  gap: 8px;\n}\n.ModelsSection_editorTitle {\n  font-size: 14px;\n  line-height: 22px;\n  font-weight: 500;\n  color: var(--dsw-alias-label-primary);\n}\n.ModelsSection_editorRoute {\n  font-size: 12px;\n  line-height: 18px;\n  color: var(--dsw-alias-label-tertiary);\n}\n.ModelsSection_field {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.ModelsSection_fieldLabel {\n  display: inline-flex;\n  align-items: center;\n  gap: 10px;\n  font-size: 12px;\n  line-height: 18px;\n  font-weight: 500;\n  color: var(--dsw-alias-label-secondary);\n}\n.ModelsSection_helpButton {\n  width: 16px;\n  height: 16px;\n  padding: 0;\n  border: 0.5px solid var(--dsw-alias-border-l3);\n  border-radius: 50%;\n  corner-shape: round;\n  background: transparent;\n  color: var(--dsw-alias-label-tertiary);\n  font: inherit;\n  font-size: 11px;\n  line-height: 15px;\n  text-align: center;\n  cursor: help;\n}\n.ModelsSection_helpButton:focus-visible {\n  color: var(--dsw-alias-label-primary);\n  border-color: var(--dsw-alias-label-tertiary);\n}\n@media (hover: hover) {\n  .ModelsSection_helpButton:hover {\n    color: var(--dsw-alias-label-primary);\n    border-color: var(--dsw-alias-label-tertiary);\n  }\n}\n.ModelsSection_textAction {\n  padding: 0 2px;\n  border: none;\n  border-radius: var(--dsw-radius-xs);\n  background: transparent;\n  color: var(--dsw-alias-label-secondary);\n  font: inherit;\n  font-size: 12px;\n  line-height: 18px;\n  text-decoration: underline;\n  text-underline-offset: 2px;\n  cursor: pointer;\n}\n@media (hover: hover) {\n  .ModelsSection_textAction:hover:not(:disabled) {\n    color: var(--dsw-alias-label-primary);\n  }\n}\n.ModelsSection_advancedHint {\n  margin: 0;\n  font-size: 12px;\n  line-height: 18px;\n  color: var(--dsw-alias-label-tertiary);\n}\n.ModelsSection_editorFooter {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.ModelsSection_editorNotes {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  min-width: 0;\n}\n.ModelsSection_editorNotes:empty {\n  display: none;\n}\n.ModelsSection_editorActions {\n  display: flex;\n  justify-content: flex-end;\n  gap: 8px;\n}\n.ModelsSection_addBlock > .ModelsSection_editorFooter {\n  margin-top: 12px;\n}\n.ModelsSection_editorFooterSticky {\n  position: sticky;\n  bottom: 0;\n  z-index: 2;\n  flex-flow: row wrap;\n  align-items: center;\n  gap: 8px 12px;\n  margin: 0 calc(-1 * var(--editor-inset)) calc(-1 * var(--editor-end));\n  padding: 12px var(--editor-inset);\n  border-top: 0.5px solid var(--dsw-alias-border-l2);\n  background: var(--dsw-alias-bg-module-platform);\n}\n.ModelsSection_editorFooterSticky::after {\n  content: \"\";\n  position: absolute;\n  top: 100%;\n  left: 0;\n  right: 0;\n  height: 100vh;\n  background: inherit;\n}\n.ModelsSection_editorFooterSticky > .ModelsSection_editorNotes {\n  flex: 1 1 200px;\n}\n.ModelsSection_editorFooterSticky > .ModelsSection_editorActions {\n  margin-left: auto;\n}\n.ModelsSection_editor :is(input, select, button) {\n  scroll-margin-bottom: 84px;\n}\n.ModelsSection_editor[data-footer-note] :is(input, select, button) {\n  scroll-margin-bottom: 224px;\n}\n.ModelsSection_addBlock {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.ModelsSection_addActions {\n  display: flex;\n}\n.ModelsSection_addButton {\n  flex: 1 1 0;\n  min-width: 180px;\n  gap: 6px;\n  height: 44px;\n  border: 1px dashed var(--dsw-alias-border-l3);\n  border-radius: var(--dsw-radius-xl);\n}\n.ModelsSection_addModes {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 8px;\n}\n.ModelsSection_addPanel {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.ModelsSection_addPanel[hidden] {\n  display: none;\n}\n.ModelsSection_addCard,\n.ModelsSection_setupCard {\n  border-radius: var(--dsw-radius-xl);\n  background: var(--dsw-alias-bg-module-platform);\n  padding: 14px 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  list-style: none;\n}\n.ModelsSection_rowCardOpen,\n.ModelsSection_addCard,\n.ModelsSection_setupCard {\n  --editor-inset: 16px;\n  --editor-end: 14px;\n  overflow: clip;\n}\n.ModelsSection_rowCardOpen .ModelsSection_editor,\n.ModelsSection_addCard .ModelsSection_editor,\n.ModelsSection_setupCard .ModelsSection_editor {\n  background: none;\n  padding: 0;\n}\n.ModelsSection_fold {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  padding-top: 12px;\n  border-top: 0.5px solid var(--dsw-alias-border-l2);\n}\n.ModelsSection_foldHead {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 4px 8px;\n  min-height: 28px;\n}\n.ModelsSection_foldToggle,\n.ModelsSection_foldTitle {\n  font: inherit;\n  font-size: 13px;\n  line-height: 20px;\n  font-weight: 500;\n  color: var(--dsw-alias-label-primary);\n}\n.ModelsSection_foldToggle {\n  display: inline-flex;\n  align-items: center;\n  gap: 2px;\n  margin-left: -4px;\n  padding: 2px 2px 2px 4px;\n  border: none;\n  border-radius: var(--dsw-radius-sm);\n  background: transparent;\n  cursor: pointer;\n}\n@media (hover: hover) {\n  .ModelsSection_foldToggle:hover {\n    background: var(--dsw-alias-interactive-bg-hover);\n  }\n}\n.ModelsSection_foldMeta {\n  font-size: 12px;\n  line-height: 18px;\n  color: var(--dsw-alias-label-tertiary);\n}\n.ModelsSection_foldActions {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  margin-left: auto;\n}\n.ModelsSection_foldBody {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.ModelsSection_foldBody[hidden] {\n  display: none;\n}\n.ModelsSection_customizedSummary {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  width: fit-content;\n  padding: 2px 4px;\n  margin-left: -4px;\n  border-radius: var(--dsw-radius-sm);\n  cursor: pointer;\n  font-size: 12px;\n  line-height: 18px;\n  font-weight: 500;\n  color: var(--dsw-alias-label-secondary);\n  list-style: none;\n}\n.ModelsSection_customizedSummary::-webkit-details-marker {\n  display: none;\n}\n.ModelsSection_customizedSummary::before {\n  content: \"\";\n  width: 5px;\n  height: 5px;\n  border-right: 1.5px solid currentcolor;\n  border-bottom: 1.5px solid currentcolor;\n  transform: rotate(-45deg) translate(-1px, -1px);\n  transition: transform 120ms ease;\n}\n.ModelsSection_retryFold[open] > .ModelsSection_customizedSummary::before {\n  transform: rotate(45deg) translate(-1px, -1px);\n}\n.ModelsSection_retryFold > .ModelsSection_customizedSummary {\n  font-weight: 400;\n  color: var(--dsw-alias-label-tertiary);\n}\n@media (hover: hover) {\n  .ModelsSection_customizedSummary:hover {\n    color: var(--dsw-alias-label-primary);\n  }\n}\n.ModelsSection_modelEmpty {\n  margin: 0;\n  padding: 12px;\n  border: 1px dashed var(--dsw-alias-border-l3);\n  border-radius: var(--dsw-radius-lg);\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 12px;\n  line-height: 18px;\n}\n.ModelsSection_modelList {\n  --model-row-gap: 12px;\n  container-type: inline-size;\n  display: flex;\n  flex-direction: column;\n  gap: var(--model-row-gap);\n}\n.ModelsSection_modelList:empty {\n  display: none;\n}\n.ModelsSection_modelEntry {\n  container: ModelsSection_model-row / inline-size;\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) 28px 28px;\n  column-gap: 6px;\n  position: relative;\n  border: 0.5px solid var(--dsw-alias-border-l4);\n  border-radius: var(--dsw-radius-lg);\n  padding: 6px 6px 6px 12px;\n}\n.ModelsSection_modelEntry[data-invalid]:not(:has(> .ModelsSection_modelRow[data-expanded])) {\n  border-color: var(--dsw-alias-state-error-primary);\n}\n.ModelsSection_modelEntry[data-invalid] > .ModelsSection_modelRow {\n  align-items: start;\n}\n.ModelsSection_modelEntry[data-invalid] > .ModelsSection_modelRow > .ModelsSection_iconButton {\n  margin-top: 2px;\n}\n.ModelsSection_modelEntry[draggable=true] {\n  cursor: grab;\n}\n.ModelsSection_modelEntry[draggable=true] .ModelsSection_iconButton {\n  cursor: pointer;\n}\n.ModelsSection_modelGrip {\n  position: absolute;\n  top: 50%;\n  left: 7px;\n  display: inline-flex;\n  color: var(--dsw-alias-label-tertiary);\n  opacity: 0;\n  pointer-events: none;\n  transform: translateY(-50%);\n}\n.ModelsSection_modelEntry[data-dragging] > .ModelsSection_modelGrip,\n.ModelsSection_modelDragPreview .ModelsSection_modelGrip {\n  opacity: 1;\n}\n@media (hover: hover) {\n  .ModelsSection_modelEntry:hover > .ModelsSection_modelGrip {\n    opacity: 1;\n  }\n}\n.ModelsSection_modelRow {\n  display: grid;\n  grid-column: 1 / -1;\n  grid-template-columns: subgrid;\n  align-items: center;\n  gap: 6px;\n}\n.ModelsSection_modelSummary {\n  grid-column: 1 / 3;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n  min-height: 32px;\n  padding-left: 10px;\n}\n.ModelsSection_modelEntry:not([draggable=true]) .ModelsSection_modelSummary {\n  cursor: pointer;\n}\n.ModelsSection_modelSummaryId,\n.ModelsSection_modelSummaryName {\n  flex: 0 1 auto;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.ModelsSection_modelSummaryId {\n  font-size: 14px;\n  line-height: 22px;\n  color: var(--dsw-alias-label-primary);\n}\n.ModelsSection_modelSummaryId[data-unnamed] {\n  color: var(--dsw-alias-label-tertiary);\n}\n.ModelsSection_modelSummaryName {\n  font-size: 13px;\n  line-height: 20px;\n  color: var(--dsw-alias-label-secondary);\n}\n@media (hover: hover) {\n  .ModelsSection_modelEntry:has(.ModelsSection_modelSummary:hover) {\n    background: var(--dsw-alias-interactive-bg-hover);\n  }\n}\n.ModelsSection_modelNameLabel {\n  display: none;\n}\n@container ModelsSection_model-row (max-width: 440px) {\n  .ModelsSection_modelRow {\n    grid-template-columns: minmax(0, 1fr) 28px 28px;\n  }\n  .ModelsSection_modelSummary {\n    grid-column: 1;\n  }\n  .ModelsSection_modelSummaryName {\n    display: none;\n  }\n  .ModelsSection_modelRow .ModelsSection_modelName {\n    grid-column: 1 / -1;\n    grid-row: 2;\n    padding-top: 6px;\n  }\n  .ModelsSection_modelNameLabel {\n    display: block;\n  }\n  .ModelsSection_modelRow > .ModelsSection_modelAdvanced {\n    grid-column: 1 / -1;\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    column-gap: 8px;\n  }\n}\n.ModelsSection_modelEntry[data-dragging] {\n  opacity: 0.5;\n}\n.ModelsSection_modelEntry[data-drop-target] {\n  z-index: 1;\n}\n.ModelsSection_modelDragPreview {\n  background: var(--dsw-alias-bg-module-platform);\n}\n.ModelsSection_modelEntry::before,\n.ModelsSection_modelEntry::after {\n  content: \"\";\n  position: absolute;\n  z-index: 1;\n  left: 0;\n  right: 0;\n  height: calc(var(--model-row-gap) / 2 + 1px);\n}\n.ModelsSection_modelEntry::before {\n  top: calc(-1 * (var(--model-row-gap) / 2 + 1px));\n}\n.ModelsSection_modelEntry::after {\n  bottom: calc(-1 * (var(--model-row-gap) / 2 + 1px));\n}\n.ModelsSection_modelEntry[data-drop-target=before]::before,\n.ModelsSection_modelEntry[data-drop-target=after]::after {\n  height: 12px;\n  background:\n    linear-gradient(\n      55deg,\n      transparent calc(50% - 1px),\n      var(--dsw-alias-state-business-primary) calc(50% - 1px) calc(50% + 1px),\n      transparent calc(50% + 1px)) 0 0 / 5px 7px no-repeat,\n    linear-gradient(\n      125deg,\n      transparent calc(50% - 1px),\n      var(--dsw-alias-state-business-primary) calc(50% - 1px) calc(50% + 1px),\n      transparent calc(50% + 1px)) 0 5px / 5px 7px no-repeat,\n    linear-gradient(var(--dsw-alias-state-business-primary) 0 0) 4px 5px / calc(100% - 4px) 2px no-repeat;\n}\n.ModelsSection_modelEntry[data-drop-target=before]::before {\n  top: calc(-1 * (var(--model-row-gap) / 2 + 6px));\n}\n.ModelsSection_modelEntry[data-drop-target=after]::after {\n  bottom: calc(-1 * (var(--model-row-gap) / 2 + 6px));\n}\n.ModelsSection_iconButton {\n  box-sizing: border-box;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 28px;\n  height: 28px;\n  border: none;\n  border-radius: var(--dsw-radius-sm);\n  background: transparent;\n  color: var(--dsw-alias-label-tertiary);\n  cursor: pointer;\n}\n@media (hover: hover) {\n  .ModelsSection_iconButton:hover:not(:disabled) {\n    background: var(--dsw-alias-interactive-bg-hover);\n    color: var(--dsw-alias-label-primary);\n  }\n}\n.ModelsSection_iconButton:disabled {\n  cursor: default;\n  opacity: 0.4;\n}\n@media (hover: hover) {\n  .ModelsSection_iconButtonDanger:hover:not(:disabled) {\n    background: var(--dsw-alias-interactive-bg-hover-danger);\n    color: var(--dsw-alias-state-error-primary);\n  }\n}\n.ModelsSection_modelAdvanced {\n  display: grid;\n  grid-column: 1 / 3;\n  grid-template-columns: subgrid;\n  row-gap: 16px;\n  padding: 16px 0 6px;\n}\n.ModelsSection_retryBody {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  margin-top: 4px;\n}\n.ModelsSection_retryCodeChoices {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));\n  gap: 6px 16px;\n}\n.ModelsSection_retryCodeAdd {\n  display: flex;\n  gap: 8px;\n  margin-top: 8px;\n}\n.ModelsSection_retryCount {\n  width: max(112px, calc((100% - 16px) / 3));\n  max-width: 100%;\n}\n.ModelsSection_retryBackoff {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(112px, 1fr));\n  align-items: end;\n  gap: 12px 8px;\n  padding-top: 8px;\n}\n.ModelsSection_modelField {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  gap: 6px;\n}\n.ModelsSection_modelInputTypes {\n  grid-column: 1 / -1;\n  min-width: 0;\n  margin: 0;\n  padding: 0;\n  border: none;\n}\n.ModelsSection_modelInputTypes legend {\n  padding: 0;\n  margin-bottom: 6px;\n}\n.ModelsSection_modelInputChoices {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 16px;\n  min-height: 32px;\n  align-items: center;\n}\n.ModelsSection_modelFieldLabel {\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 12px;\n  line-height: 18px;\n}\n.ModelsSection_modelReasoning {\n  grid-column: 1 / -1;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  min-width: 0;\n}\n.ModelsSection_modelReasoningLabel {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n}\n.ModelsSection_modelReasoningHead {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n.ModelsSection_modelReasoningRow {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) auto;\n  align-items: center;\n  gap: 6px;\n}\n.ModelsSection_modelReasoningRow .ModelsSection_selectInput {\n  max-width: none;\n}\n.ModelsSection_modelReasoningValueInput {\n  font-family: var(--ds-font-family-code);\n  font-size: 13px;\n}\n.ModelsSection_addModelButton {\n  box-sizing: border-box;\n  align-self: flex-start;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 32px;\n  padding: 0 10px;\n  border: 0.5px solid var(--dsw-alias-border-l3);\n  border-radius: var(--dsw-radius-md);\n  background: transparent;\n  color: var(--dsw-alias-label-primary);\n  font: inherit;\n  font-size: 12px;\n  line-height: 18px;\n  cursor: pointer;\n  margin-top: 4px;\n}\n@media (hover: hover) {\n  .ModelsSection_addModelButton:hover:not(:disabled) {\n    background: var(--dsw-alias-interactive-bg-hover);\n  }\n}\n.ModelsSection_input {\n  box-sizing: border-box;\n  width: 100%;\n  height: 32px;\n  padding: 0 10px;\n  border: 0.5px solid var(--dsw-alias-border-l4);\n  border-radius: var(--dsw-radius-md);\n  font: inherit;\n  font-size: 14px;\n  line-height: 22px;\n  background: var(--dsw-alias-bg-layer-1);\n  color: var(--dsw-alias-label-primary);\n}\nselect.ModelsSection_input {\n  max-width: 240px;\n  cursor: pointer;\n}\n.ModelsSection_input:focus {\n  outline: none;\n  border-color: var(--dsw-alias-state-business-primary);\n}\n.ModelsSection_input[aria-invalid=true] {\n  border-color: var(--dsw-alias-state-error-primary);\n}\n.ModelsSection_input::placeholder {\n  color: var(--dsw-alias-label-tertiary);\n}\n.ModelsSection_input:disabled {\n  opacity: 0.6;\n  cursor: default;\n}\n.ModelsSection_keyInput {\n  position: relative;\n}\n.ModelsSection_keyDisplay {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 32px;\n}\n.ModelsSection_keyDisplay .ModelsSection_iconButton {\n  flex: none;\n}\n.ModelsSection_keyDisplayValue {\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  font-size: 14px;\n  line-height: 22px;\n  color: var(--dsw-alias-label-primary);\n}\n.ModelsSection_keyInputFilled {\n  padding-right: 40px;\n}\n.ModelsSection_keyToggle {\n  position: absolute;\n  inset: 1px 1px 1px auto;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 32px;\n  padding: 0;\n  border: none;\n  border-radius: var(--dsw-radius-md);\n  background: none;\n  color: var(--dsw-alias-label-secondary);\n  cursor: pointer;\n}\n@media (hover: hover) {\n  .ModelsSection_keyToggle:hover:not(:disabled) {\n    color: var(--dsw-alias-label-primary);\n  }\n}\n.ModelsSection_keyToggle:focus-visible {\n  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  outline-offset: -2px;\n}\n.ModelsSection_keyToggle:disabled {\n  opacity: 0.6;\n  cursor: default;\n}\n.ModelsSection_selectInput {\n  appearance: none;\n  padding-right: 32px;\n  background-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12' fill='none'%3E%3Cpath d='M3 4.5L6 7.5L9 4.5' stroke='%2381858C' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\");\n  background-repeat: no-repeat;\n  background-position: right 12px center;\n  background-size: 12px 12px;\n}\n.ModelsSection_error {\n  margin: 0;\n  font-size: 12px;\n  line-height: 18px;\n  color: var(--dsw-alias-state-error-primary);\n}\n.ModelsSection_failure {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  min-width: 0;\n}\n.ModelsSection_guideNote {\n  margin: 0;\n  font-size: 12px;\n  line-height: 18px;\n}\n.ModelsSection_guideLink {\n  color: var(--dsw-alias-link);\n  text-decoration: none;\n}\n@media (hover: hover) {\n  .ModelsSection_guideLink:hover {\n    text-decoration: underline;\n  }\n}\n.ModelsSection_deleteDialog {\n  width: min(480px, 100%);\n}\n.ModelsSection_deleteConfirm:not(:disabled) {\n  --dsh-button-outline-color: var(--dsw-alias-state-error-primary);\n  color: var(--dsw-alias-state-error-primary);\n}\n@media (hover: hover) {\n  .ModelsSection_deleteConfirm:hover:not(:disabled) {\n    background: var(--dsw-alias-interactive-bg-hover-danger);\n  }\n}\n.ModelsSection_hiddenLabel {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  overflow: hidden;\n  clip: rect(0 0 0 0);\n  white-space: nowrap;\n}\n@media (prefers-reduced-motion: reduce) {\n  .ModelsSection_customizedSummary::before,\n  .ModelsSection_switchThumb {\n    transition: none;\n  }\n}\n.ModelsSection_fetchDialog {\n  max-width: 520px;\n  --dsh-scrollbar-thumb: var(--dsw-alias-scrollbar-bg-l2);\n  --dsh-scrollbar-thumb-hover: var(--dsw-alias-scrollbar-hover-l2);\n}\n.ModelsSection_candidateToolbar {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 6px;\n}\n.ModelsSection_candidateSearch {\n  min-width: 0;\n  flex: 1 1 240px;\n}\n.ModelsSection_candidateList {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  max-height: 320px;\n  margin: 0;\n  overflow-y: auto;\n  padding: 0;\n  list-style: none;\n}\n.ModelsSection_candidate {\n  border-radius: var(--dsw-radius-md);\n}\n.ModelsSection_candidateLabel {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 6px 8px;\n  cursor: pointer;\n}\n.ModelsSection_candidateId {\n  flex: 1 1 auto;\n  min-width: 0;\n  font-family: var(--ds-font-family-code);\n  font-size: 13px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.ModelsSection_candidateEmpty {\n  margin: 24px 0;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 13px;\n  line-height: 20px;\n  text-align: center;\n}\n.ModelsSection_sectionHeader {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n@media (pointer: coarse) {\n  .ModelsSection_input {\n    font-size: 16px;\n  }\n}\n\n/* src/client/aliyun-models.module.css */\n.aliyun_models_card {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  min-width: 0;\n}\n.aliyun_models_card[hidden] {\n  display: none;\n}\nli [data-slot=\"settings.models.provider-card\"]:has(> [data-aliyun-model-router-card]) + div {\n  display: none;\n}\n.aliyun_models_switchRow {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n}" } } }),
})
