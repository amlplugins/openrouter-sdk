/**
 * @amlplugins/openrouter-sdk
 *
 * Thin namespaced re-export of the native @openrouter/sdk SDK.
 *
 * Symmetry rule (.claude/rules/definitions/ageni.md): every @amlplugins/google-*
 * package shares this shape — a single root index re-exporting the wrapped
 * vendor SDK with zero domain modeling on top.
 *
 * OpenRouter SDK — unified type-safe gateway to 300+ LLMs (GPT, Claude, Gemini, Llama, DeepSeek, Mistral, Qwen) with auto-routing.
 */

import * as _sdk from "@openrouter/sdk";
export * from "@openrouter/sdk";
export { _sdk as sdk };
export default _sdk;
