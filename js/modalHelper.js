namespace RedAndWhite.WebApp.wwwroot.js
{
    public class modalHelper
    {

        window.setModalPosition = () => {
            const modal = document.querySelector(".modal-container");
            if (modal) {
                modal.style.top = "50%";
                modal.style.opacity = "1";
            }
        };
    }
}
