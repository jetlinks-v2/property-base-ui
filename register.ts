import { defineAsyncComponent } from 'vue'
import i18n from '@jetlinks-web-core/locales'
import type { EntityFormExtension } from '@jetlinks-web-core/entity-form'
import * as apis from './api'
import ProjectSelect from './components/ProjectSelect.vue'
import SpaceInformation from './views/charging/components/SpaceInformation.vue'
import UserIdentityTags from './views/charging/User/UserIdentityTags.vue'

/** 跨模块公开资源；菜单由宿主单独收集，不在业务模块重复注册。 */
export default {
  apis,
  entityFormExtensions: {
    service: {
      point: 'entity:space:information', scope: 'subject', contractVersion: 1,
      source: { extensionKey: 'propertyService' },
      label: () => i18n.global.t('PropertyBase.service'),
      fieldUI: { phone: { renderer: 'property-base-ui/servicePhone' } }
    } satisfies EntityFormExtension
  },
  fieldRenderers: {
    servicePhone: {
      label: () => i18n.global.t('PropertyBase.phone'),
      valueTypes: ['string'],
      display: defineAsyncComponent(() => import('./components/ServicePhone.vue'))
    }
  },
  objectPages: {
    'property.house': {
      name: () => i18n.global.t('Archive.house'),
      objectTypes: ['space'],
      businessProfile: { providerId: 'property-base', profileKeys: ['house'] },
      component: defineAsyncComponent(() => import('./views/charging/Space/HouseProfile.vue'))
    }
  },
  components: { ProjectSelect, SpaceInformation, UserIdentityTags }
}
