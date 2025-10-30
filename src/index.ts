import { init as miHeader } from "./Comp/header";
import { init as miPagina } from "./Comp/pagina";
import { init as miFooter } from "./Comp/footer";

(function main(){
    class miRoot extends HTMLElement {
        constructor() {
            super();
            this.render();
        }

        render() {
            miHeader();
            miPagina();
            miFooter();
        }
    }

    customElements.define("mi-root", miRoot);
})();
