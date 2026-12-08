function addNavbar() {
    const navbarBox = document.getElementById("navbar");

    if (!navbarBox) {
        return;
    }

    navbarBox.innerHTML = `
        <nav class="common-navbar">
            <div class="common-logo">Shop<span>Zone</span></div>
            <div class="common-links">
                <a href="index.html">Home</a>
                <a href="products.html">Products</a>
                <a href="cart.html">Cart</a>
                <a href="login.html">Login</a>
                <a href="profile.html">Profile</a>
            </div>
        </nav>
    `;
}

addNavbar();
