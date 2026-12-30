const {h, createApp, ref, reactive, onMounted, nextTick} = Vue;
const {animate, scroll} = Motion;
const html = htm.bind(h);
const Lel = {
  setup: function() {
    const state = reactive({clicked: 0});
    const style0 = {width: "100%", display: "block"};
    const style1 = {width: "100%", display: "block"};
    function fnclick() {
      state.clicked = 1;
        fetch(
          "/lol.php", {
             method: "POST"
          }
        )
        .then(function(res) {
          if (!res.ok) {
            throw new Error("Request failed: " + res.status);
          }
          return res.json();
        })
        .then(function(iii) {
           window.location.assign("/");
        })
        .catch(function(err) {
          console.log(err);
          alert(err);
        })
        .finally(function() {
          state.clicked = 0;
        });
    }
    }
    return () => html`
      <img style=${style1} src="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fbrewminate.com%2Fwp-content%2Fuploads%2F2020%2F07%2F070120-16-History-Literature-Poe-Masque-Red-Death.jpg" />
      ${state.clicked == 0
        ? html `<button style=${style0} onClick=${fnclick1}>Button</button>`
        : html `<button style=${style0} disabled></button>`
      }
    `;
  }
}
createApp(Lel).mount("#dv0");
