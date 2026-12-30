const {h, ref} = Vue;
const html = htm.bind(h);
export const Kek = {
  setup: function() {
    const ddd = ref("");
    function iinput(event) {
      ddd.value = event.target.value;
    }
    function fun() {
      alert(ddd.value);
    }
    return () => html`
      <input value=${ddd.value} onInput=${iinput} class="form-control"></input>
      <button onClick=${fun} type="button">Button</button>
      <p>${ddd.value}</p>
   `;
  }
};
