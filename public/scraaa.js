const {createApp, h, ref, reactive, provide, inject, watch} = Vue;
    const {animate, scroll} = Motion;
    const html = htm.bind(h);
    const Cmpbutton = {
      setup: function(props, context) {
        const ddd1 = ref("");
        function iinput1(event) {
          ddd1.value = event.target.value;
        }
        const ddd2 = ref("");
        function iinput2(event) {
          ddd2.value = event.target.value;
        }
        const state = reactive({
          clicked: 0
        });
        const sst = reactive({
          val: 0
        });
        const inn = ref("");
        const styled = {
          width: "100%",
          display: "block",
        }
        const style0 = {
          width: "100%",
          display: "block", 
          height: "35px",
          boxSizing: "border-box"
        }
        const style1 = {
          width: "100%",
          display: "block",
          height: "35px"
        };
        function fnclick1() {
          state.clicked = 1;
          fetch(
            "/kek.php", {
               method: "POST",
               headers: {"Content-Type": "application/json"},
               body: JSON.stringify({"name": ddd1.value, "password": ddd2.value})
            }
          )
          .then(function(res) {
            if (!res.ok) {
              throw new Error("Request failed: " + res.status);
            }
            return res.json();
          })
          .then(function(iii) {
            alert(`Welcome, ${iii.name}.`);
            inn.value = html([iii.hhh]);
            sst.val = 1;
          })
          .catch(function(err) {
            console.log(err);
            alert(err);
          })
          .finally(function() {
            state.clicked = 0;
          });
        }
        return () => html `
          <div style=${styled}>
            ${sst.val == 0
              ? html`<input style=${style0} value=${ddd1.value} onInput=${iinput1}></input>
                <input type="password" style=${style0} value=${ddd2.value} onInput=${iinput2}></input>
                ${state.clicked == 0
                  ? html `<button style=${style1} onClick=${fnclick1}>Button</button>`
                  : html `<button style=${style1} disabled></button>`
                }`
              : html`${inn.value}`
            }
        </div>
        `;
      }
    };
    const Vuapp = {
      components: {
        Cmpbutton
      },
      setup: function() {
        return () => html `
        <${Cmpbutton}/>
        <br/>
        `;
      }
    };
    createApp(Vuapp).mount("#dv0");
