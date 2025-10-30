export function init () { 
    class miHeader extends HTMLElement {
        constructor() {
            super();
            this.render();
        }
        
        render() {
            const shadow = this.attachShadow({mode: 'open'});
            shadow.innerHTML = `
                <style>
                    .header{
                        background-color: #FF8282;
                        width: 100%;
                        padding: 20px;
                        box-sizing: border-box;
                        text-align: center;
                        font-size: 13px;
                        font-weight: bold;
                    }
                </style>
                <div class="header">
                    Header
                </div>
            `;
        }
    };
    customElements.define("mi-header", miHeader);
};