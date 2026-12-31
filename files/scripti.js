const {createApp, h, ref, reactive, watch} = Vue;
const {animate, scroll} = Motion;
const html = htm.bind(h);
const mstate = reactive({val: 0});
const Vuapp = [];
Vuapp[0] = (await import('./vobi.js')).default;
const aarr = [];
function mmmm(ppaa) {
  aarr[0] = createApp(ppaa, {Vuapp, mstate});
  aarr[0].mount("#container");
}
mmmm(Vuapp[0]);
watch(mstate, () => {
  if (mstate.val == 1) {
    aarr[0].unmount();
    mmmm(Vuapp[0]);
    mstate.val = 0;
  }
});
