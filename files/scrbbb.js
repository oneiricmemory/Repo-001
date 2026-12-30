const {h, createApp, ref, reactive, onMounted, nextTick} = Vue;
const {animate, scroll} = Motion;
const html = htm.bind(h);
const Lel = {
  setup: function() {
    const style1 = {width: "100%"};
    return () => html`
      <img style=${style1} src="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fbrewminate.com%2Fwp-content%2Fuploads%2F2020%2F07%2F070120-16-History-Literature-Poe-Masque-Red-Death.jpg" />
    `;
  }
}
createApp(Lel).mount("#dv0");
