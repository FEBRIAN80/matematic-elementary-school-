document.addEventListener("DOMContentLoaded", () => {
  const burger = document.getElementById("burger");
  const navLinks = document.getElementById("nav-links");
  const links = document.querySelectorAll(".nav-links a");

  // Toggle mobile menu
  if (burger && navLinks) {
    burger.addEventListener("click", () => {
      navLinks.classList.toggle("active");
      burger.classList.toggle("toggle");
    });
  }

  // Smooth scrolling and active link highlighting
  links.forEach(link => {
    link.addEventListener("click", e => {
      // Smooth scroll
      const href = link.getAttribute("href");
      if (href.startsWith("#")) {
        e.preventDefault();
        const targetId = href.substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
          targetElement.scrollIntoView();
        }
      }

      
      links.forEach(l => l.classList.remove("active"));
      link.classList.add("active");

    
      if (navLinks.classList.contains("active")) {
        navLinks.classList.remove("active");
        burger.classList.remove("toggle");
      }
    });
  });


  const sections = document.querySelectorAll("section");
  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      if (pageYOffset >= sectionTop - 85) { 
        current = section.getAttribute("id");
      }
    });

    links.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href").includes(current)) {
        link.classList.add("active");
      }
    });
  });

  
  const display = document.getElementById("calc-display");
  const buttons = document.querySelectorAll(".btn-calc");

  let currentValue = "";
  let operator = "";
  let previousValue = "";

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const value = button.dataset.value;

      if (value === "C") {
        currentValue = "";
        operator = "";
        previousValue = "";
        display.innerText = "0";
        return;
      }

      if (value === "=") {
        if (currentValue && previousValue && operator) {
          currentValue = calculate(previousValue, operator, currentValue);
          display.innerText = currentValue;
          previousValue = "";
          operator = "";
        }
        return;
      }

      if (["+", "-", "*", "/"].includes(value)) {
        if (currentValue) {
          if (previousValue) {
            previousValue = calculate(previousValue, operator, currentValue);
          } else {
            previousValue = currentValue;
          }
          operator = value;
          currentValue = "";
        }
        return;
      }

      currentValue += value;
      display.innerText = currentValue;
    });
  });

  function calculate(val1, op, val2) {
    const num1 = parseFloat(val1);
    const num2 = parseFloat(val2);
    switch (op) {
      case "+":
        return (num1 + num2).toString();
      case "-":
        return (num1 - num2).toString();
      case "*":
        return (num1 * num2).toString();
      case "/":
        return (num1 / num2).toString();
      default:
        return "";
    }
  }
});
