import { getModuleRoutesMap } from '@jetlinks-web/utils'
import { moduleRegistry } from '@jetlinks-web-core/utils/module-registry'
import type { SubscribedAppMeta } from '@jetlinks-web-core/types/module'
import registerSetting from './register'
import { name } from './package.json'

export const PROPERTY_BASE_APP_ID = 'property-base'

// 保留既有 charging/* 页面编码，已初始化的菜单及按钮授权无需更换标识。
const routerModules = import.meta.glob('./views/**/index.vue')

export default {
  getAsyncRoutesMap: () => getModuleRoutesMap(routerModules),
  getExtraRoutesMap: () => ({}),
  getComponents: () => ({}),
  getCoreRouteOverrides: () => [],
  getSubscribedAppMeta: (): SubscribedAppMeta => ({
    appId: PROPERTY_BASE_APP_ID,
    nameKey: 'PropertyBaseSubscribedApp.name',
    descKey: 'PropertyBaseSubscribedApp.desc',
    fallbackName: '智慧物业',
    accent: 'success',
    sortIndex: 40,
    iconSvg: {
      viewBox: '0 0 24 24',
      paths: [
        'M3 10.5 12 3l9 7.5',
        'M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5',
        'M9.5 21v-6h5v6',
      ],
    },
  }),
  register: () => moduleRegistry.register(name, registerSetting)
}
