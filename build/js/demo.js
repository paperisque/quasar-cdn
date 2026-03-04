(function(vue, pinia, Quasar2) {
  "use strict";
  const useCdnStore = pinia.defineStore("cdn", () => {
    const loading = vue.ref(false);
    const done = vue.ref(false);
    const load = async () => {
      loading.value = true;
      done.value = false;
      await new Promise((resolve) => setTimeout(resolve, 2e3));
      loading.value = false;
      done.value = true;
      Quasar2.Notify.create({
        type: "positive",
        message: "done"
      });
    };
    return { loading, done, load };
  });
  const _hoisted_1 = {
    class: "q-pa-md bg-grey-9 text-white",
    style: { "position": "relative" }
  };
  const _hoisted_2 = {
    key: 0,
    class: "text-positive q-mt-sm"
  };
  const _sfc_main = /* @__PURE__ */ vue.defineComponent({
    __name: "App",
    setup(__props) {
      const store = useCdnStore();
      vue.onMounted(() => {
        store.load();
      });
      return (_ctx, _cache) => {
        const _component_q_inner_loading = vue.resolveComponent("q-inner-loading");
        const _component_q_item_section = vue.resolveComponent("q-item-section");
        const _component_q_item = vue.resolveComponent("q-item");
        const _component_q_item_label = vue.resolveComponent("q-item-label");
        const _component_q_list = vue.resolveComponent("q-list");
        const _directive_ripple = vue.resolveDirective("ripple");
        return vue.openBlock(), vue.createElementBlock("div", _hoisted_1, [
          vue.createVNode(_component_q_inner_loading, {
            showing: vue.unref(store).loading,
            color: "white"
          }, null, 8, ["showing"]),
          vue.createVNode(_component_q_list, {
            dark: "",
            bordered: "",
            separator: "",
            style: { "max-width": "318px" }
          }, {
            default: vue.withCtx(() => [
              vue.withDirectives((vue.openBlock(), vue.createBlock(_component_q_item, { clickable: "" }, {
                default: vue.withCtx(() => [
                  vue.createVNode(_component_q_item_section, null, {
                    default: vue.withCtx(() => [..._cache[0] || (_cache[0] = [
                      vue.createTextVNode("CDN for production", -1)
                    ])]),
                    _: 1
                  })
                ]),
                _: 1
              })), [
                [_directive_ripple]
              ]),
              vue.withDirectives((vue.openBlock(), vue.createBlock(_component_q_item, { clickable: "" }, {
                default: vue.withCtx(() => [
                  vue.createVNode(_component_q_item_section, null, {
                    default: vue.withCtx(() => [
                      vue.createVNode(_component_q_item_label, null, {
                        default: vue.withCtx(() => [..._cache[1] || (_cache[1] = [
                          vue.createTextVNode("DEV", -1)
                        ])]),
                        _: 1
                      }),
                      vue.createVNode(_component_q_item_label, { caption: "" }, {
                        default: vue.withCtx(() => [..._cache[2] || (_cache[2] = [
                          vue.createTextVNode("Dev Server with DevTools", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              })), [
                [_directive_ripple]
              ])
            ]),
            _: 1
          }),
          vue.unref(store).done ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_2, "done")) : vue.createCommentVNode("", true)
        ]);
      };
    }
  });
  const el = document.getElementById("app");
  if (el) {
    const app = vue.createApp(_sfc_main);
    app.use(pinia.createPinia());
    app.use(Quasar2, {
      plugins: { Notify: Quasar2.Notify },
      config: {
        notify: { position: "top-right", timeout: 2500 }
      }
    });
    app.mount(el);
  }
})(Vue, Pinia, Quasar);
//# sourceMappingURL=demo.js.map
