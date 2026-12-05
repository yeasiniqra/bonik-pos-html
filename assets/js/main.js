"use strict";

document.addEventListener("DOMContentLoaded", () => {

/*** Mobile menu: the nav panel under the header bar ***/
const menu = document.querySelector('.off-canvas-menu');
const overlay = document.querySelector('.overlay');
const menuToggle = document.querySelector('.menu-toggle');

if (menu && overlay && menuToggle) {
  const setMenu = (open) => {
    menu.classList.toggle('open', open);
    overlay.classList.toggle('active', open);
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };

  menuToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    setMenu(!menu.classList.contains('open'));
  });

  overlay.addEventListener('click', () => setMenu(false));

  // Close when clicking outside the menu and the toggle button
  window.addEventListener('click', (event) => {
    if (menu.classList.contains('open') && !menu.contains(event.target) && !menuToggle.contains(event.target)) {
      setMenu(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
      setMenu(false);
      menuToggle.focus();
    }
  });
}


  /*** Mobile dropdown menu ***/
  document.querySelectorAll('.menu-item-has-children > a').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const subMenu = link.parentNode.querySelector('.sub-menu');
      if (!subMenu) return;
      const open = subMenu.classList.toggle('show');
      link.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });

  /*** Video popup ***/
  const openPopupBtn = document.getElementById('openPopupBtn');
  const closePopupBtn = document.getElementById('closePopupBtn');
  const popup = document.getElementById('popup');

  if (openPopupBtn && closePopupBtn && popup) {
    openPopupBtn.addEventListener('click', () => {
      popup.style.display = 'block';
      document.body.classList.add('hide-scroll');
    });

    closePopupBtn.addEventListener('click', () => {
      popup.style.display = 'none';
      document.body.classList.remove('hide-scroll');
    });
  }

  /*** Sticky Header ***/
  const header = document.querySelector(".header-area");
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 120) header.classList.add("sticky-menu");
      else header.classList.remove("sticky-menu");
    });
  }

  /*** Counter Up ***/
  const animateCounter = (selector, start, end, duration) => {
    const el = document.querySelector(selector);
    if (!el) return;
    let startTime = null;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      el.innerText = Math.floor(progress * (end - start) + start);
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  };

  const startCounters = () => {
    animateCounter("#count1", 300, 25, 1000);
    animateCounter("#count2", 5000, 100, 1500);
    animateCounter("#count3", 1000, 150, 2000);
    animateCounter("#count4", 500, 20, 2500);
    animateCounter("#count5", 500, 2, 2500);
    animateCounter("#count6", 500, 96, 2500);
  };

  let counterTriggered = false;
  const counterTriggerElement = document.querySelector("#highlight-area");

  if (counterTriggerElement) {
    window.addEventListener("scroll", () => {
      if (!counterTriggered && counterTriggerElement.getBoundingClientRect().top <= window.innerHeight - 50) {
        startCounters();
        counterTriggered = true;
      }
    });
  }

  /*** Progress Bar Animation ***/
  let progressTriggered = false;
  const loadBars = () => {
    document.querySelectorAll(".bar").forEach(current => {
      let startWidth = 0;
      const endWidth = current.dataset.size;
      const interval = setInterval(() => {
        if (startWidth >= endWidth) clearInterval(interval);
        else {
          startWidth++;
          current.style.width = `${startWidth}%`;
          current.firstElementChild.innerText = `${startWidth}%`;
        }
      }, 20);
    });
  };

  window.addEventListener("scroll", () => {
    if (progressTriggered) return;
    const bars = document.querySelectorAll(".bar");
    bars.forEach(bar => {
      if (bar.getBoundingClientRect().top <= window.innerHeight) {
        progressTriggered = true;
        setTimeout(loadBars, 1000);
      }
    });
  });

  /*** Back to Top Button ***/
  const backToTopBtn = document.getElementById("backToTopBtn");
  if (backToTopBtn) {
    window.addEventListener("scroll", () => {
      backToTopBtn.style.display = window.pageYOffset > 200 ? "block" : "none";
    });

    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /*** Accordion ***/
  const setAccordion = (button, open) => {
    const content = button.nextElementSibling;
    button.classList.toggle('active', open);
    button.setAttribute('aria-expanded', open ? 'true' : 'false');
    content.setAttribute('aria-hidden', open ? 'false' : 'true');
    content.style.maxHeight = open ? content.scrollHeight + 'px' : 0;
    button.querySelector('.toggle-icon').textContent = open ? '-' : '+';
  };

  const accordionHeaders = document.querySelectorAll('.accordion-header');
  accordionHeaders.forEach(button => {
    // panels marked open in the markup get their real height
    if (button.classList.contains('active')) setAccordion(button, true);

    button.addEventListener('click', () => {
      const active = document.querySelector('.accordion-header.active');
      if (active && active !== button) setAccordion(active, false);
      setAccordion(button, !button.classList.contains('active'));
    });
  });

  // keep open panels fitting their text once web fonts load and when the layout width changes
  const refreshOpenPanels = () => {
    document.querySelectorAll('.accordion-header.active').forEach(button => {
      const content = button.nextElementSibling;
      content.style.maxHeight = content.scrollHeight + 'px';
    });
  };
  let accordionResize;
  window.addEventListener('load', refreshOpenPanels);
  window.addEventListener('resize', () => {
    clearTimeout(accordionResize);
    accordionResize = setTimeout(refreshOpenPanels, 150);
  });

  /*** Product Tabs ***/
  const tabs = document.querySelectorAll('.tab');
  const contents = document.querySelectorAll('.tab-content');
  const dropdownToggle = document.querySelector('.dropdown-toggle');
  const dropdownMenu = document.querySelector('.dropdown-menu');

  if (tabs.length > 0 && contents.length > 0) {
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const target = tab.getAttribute('data-tab');

        tabs.forEach(t => {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');

        contents.forEach(content => {
          content.classList.remove('active');
          content.style.display = 'none';
          content.style.opacity = 0;
        });

        const activeContent = document.getElementById(target);
        if (activeContent) {
          activeContent.style.display = 'block';
          requestAnimationFrame(() => {
            activeContent.classList.add('active');
            activeContent.style.opacity = 1;
          });
        }

        if (dropdownMenu && dropdownMenu.contains(tab)) {
          dropdownMenu.classList.remove('show');
        }
      });
    });
  }

  if (dropdownToggle && dropdownMenu) {
    dropdownToggle.addEventListener('click', () => {
      dropdownMenu.classList.toggle('show');
    });

    document.addEventListener('click', (e) => {
      if (!dropdownToggle.contains(e.target) && !dropdownMenu.contains(e.target)) {
        dropdownMenu.classList.remove('show');
      }
    });
  }


  /*** Key Features diagram: scroll reveal + pause icon loops while off-screen ***/
  const keyCoreSections = document.querySelectorAll('.key-core');

  if (keyCoreSections.length) {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasIO = 'IntersectionObserver' in window;

    keyCoreSections.forEach((section) => {
      const revealItems = section.querySelectorAll('[data-reveal]');
      const inviewItems = section.querySelectorAll('[data-inview]');

      // Stagger children of [data-reveal-stagger="ms"], restarting every [data-reveal-cols] items
      section.querySelectorAll('[data-reveal-stagger]').forEach((group) => {
        const step = parseInt(group.dataset.revealStagger, 10) || 90;
        const cols = parseInt(group.dataset.revealCols, 10) || 4;
        group.querySelectorAll('[data-reveal]').forEach((el, i) => {
          el.style.setProperty('--reveal-delay', `${(i % cols) * step}ms`);
        });
      });

      if (!hasIO || reduceMotion) {
        revealItems.forEach((el) => el.classList.add('is-visible'));
      } else {
        const revealObserver = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          });
        }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
        revealItems.forEach((el) => revealObserver.observe(el));
      }

      if (!hasIO) {
        inviewItems.forEach((el) => el.classList.add('is-inview'));
      } else {
        const inviewObserver = new IntersectionObserver((entries) => {
          entries.forEach((entry) => entry.target.classList.toggle('is-inview', entry.isIntersecting));
        }, { rootMargin: '100px 0px' });
        inviewItems.forEach((el) => inviewObserver.observe(el));
      }
    });
  }

});
