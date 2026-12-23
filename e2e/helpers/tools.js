// @ts-check
import { toolsRegistry } from '../../src/config/tools.js'

export const TOOL_SLUGS = toolsRegistry.map((tool) => tool.slug)

export const LANG_CODES = ['en', 'gu', 'hi']