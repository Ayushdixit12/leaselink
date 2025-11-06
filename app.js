document.addEventListener("DOMContentLoaded", () => {
  const pages = {
    home: document.getElementById("homePage"),
    login: document.getElementById("loginPage"),
    register: document.getElementById("registerPage"),
    create: document.getElementById("createPage"),
  };

  function showPage(page) {
    Object.values(pages).forEach(p => {
      p.classList.add("hidden");
      p.style.opacity = 0;
    });

    pages[page].classList.remove("hidden");
    setTimeout(() => {
      pages[page].style.opacity = 1;
      pages[page].style.transition = "opacity 0.4s ease-in-out";
    }, 50);

    document.querySelectorAll("nav a").forEach(link => {
      link.classList.toggle("active", link.getAttribute("data-page") === page);
    });
  }

  document.querySelectorAll("nav a, .switch-text a, .hero button").forEach(link => {
    link.addEventListener("click", (e) => {
      const page = link.getAttribute("data-page");
      if (page) showPage(page);
      e.preventDefault();
    });
  });

  // Demo Listings
  let demoListings = [
    {
      title: "2BHK near College",
      price: 8000,
      address: "Civil Lines, Prayagraj",
      furnished: "Yes",
      bedrooms: 2,
      img: "https://images.unsplash.com/photo-1572120360610-d971b9c22020?crop=entropy&cs=tinysrgb&fit=max&h=200"
    },
    {
      title: "Single Room PG",
      price: 4000,
      address: "Gomti Nagar, Lucknow",
      furnished: "No",
      bedrooms: 1,
      img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?crop=entropy&cs=tinysrgb&fit=max&h=200"
    }
  ];

  const listingsContainer = document.getElementById("listings");

  function renderListings(listings) {
    listingsContainer.innerHTML = "";
    if (listings.length === 0) {
      listingsContainer.innerHTML = "<p>No rooms available matching your filters.</p>";
      return;
    }
    listings.forEach(listing => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <div class="card-image">
          <img src="${listing.img}" alt="Room">
          <div class="price-badge">₹${listing.price}</div>
        </div>
        <div class="card-content">
          <h3>${listing.title}</h3>
          <p class="address"><i class="fas fa-map-marker-alt"></i> ${listing.address}</p>
          <p><strong>Bedrooms:</strong> ${listing.bedrooms}</p>
          <p><strong>Furnished:</strong> ${listing.furnished}</p>
        </div>`;
      listingsContainer.appendChild(card);
    });
  }

  renderListings(demoListings);

  // Filter logic
  document.getElementById("searchBtn").addEventListener("click", () => {
    const location = document.getElementById("filterLocation").value.toLowerCase();
    const maxPrice = parseInt(document.getElementById("filterPrice").value);
    const bedrooms = parseInt(document.getElementById("filterBedrooms").value);

    const filtered = demoListings.filter(listing => {
      return (
        (!location || listing.address.toLowerCase().includes(location)) &&
        (!maxPrice || listing.price <= maxPrice) &&
        (!bedrooms || listing.bedrooms == bedrooms)
      );
    });

    renderListings(filtered);
  });

  // Mobile Menu Toggle
  document.getElementById("menuToggle").addEventListener("click", () => {
    document.getElementById("navbar").classList.toggle("show");
  });

  // Image Preview
  const propertyImages = document.getElementById("propertyImages");
  const imagePreview = document.getElementById("imagePreview");

  if (propertyImages) {
    propertyImages.addEventListener("change", () => {
      imagePreview.innerHTML = "";
      Array.from(propertyImages.files).forEach(file => {
        const reader = new FileReader();
        reader.onload = e => {
          const img = document.createElement("img");
          img.src = e.target.result;
          imagePreview.appendChild(img);
        };
        reader.readAsDataURL(file);
      });
    });
  }

  // ================= Dark / Light Mode Toggle =================
  const themeToggle = document.getElementById("themeToggle");
  const body = document.body;

  if (localStorage.getItem("theme") === "dark") {
    body.classList.add("dark-mode");
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
  }

  themeToggle.addEventListener("click", () => {
    body.classList.toggle("dark-mode");

    if (body.classList.contains("dark-mode")) {
      themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
      localStorage.setItem("theme", "dark");
    } else {
      themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
      localStorage.setItem("theme", "light");
    }
  });
});
