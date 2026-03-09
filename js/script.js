const isSubpagePath = window.location.pathname.toLowerCase().includes('/pages/');
const mailEndpoint = isSubpagePath ? '../send-mail.php' : 'send-mail.php';

async function sendFormToServer(formData) {
  const response = await fetch(mailEndpoint, {
    method: 'POST',
    body: formData
  });

  const result = await response.json().catch(() => ({ success: false }));
  if (!response.ok || !result.success) {
    throw new Error(result.message || 'Senden fehlgeschlagen');
  }

  return result;
}

async function sendEmail() {
  const form = document.getElementById('multiStepForm');
  if (!form) return;

  const requiredGroups = new Set();
  const requiredFields = Array.from(form.querySelectorAll('[required]'));
  const firstInvalid = requiredFields.find((field) => {
    if (field.type === 'radio') {
      if (requiredGroups.has(field.name)) return false;
      requiredGroups.add(field.name);
      const groupChecked = form.querySelector(`input[type="radio"][name="${field.name}"]:checked`);
      return !groupChecked;
    }
    return !field.checkValidity();
  });

  if (firstInvalid) {
    const invalidStep = firstInvalid.closest('.step');
    const allSteps = Array.from(form.querySelectorAll('.step'));
    const invalidStepIndex = invalidStep ? allSteps.indexOf(invalidStep) : -1;
    if (invalidStepIndex >= 0 && typeof showStep === 'function') {
      if (typeof currentStep !== 'undefined') currentStep = invalidStepIndex;
      showStep(invalidStepIndex);
    }
    firstInvalid.reportValidity();
    firstInvalid.focus();
    return;
  }

  const formData = new FormData(form);
  const fullName = String(formData.get('FullName') || '').trim();
  const phone = String(formData.get('PhoneNumber') || '').trim();
  if (!fullName) {
    alert('Bitte Name eingeben.');
    return;
  }
  if (!/^\d{8,15}$/.test(phone)) {
    alert('Bitte Telefonnummer nur mit Ziffern eingeben.');
    return;
  }
  formData.append('form_source', 'main_multistep');

  try {
    await sendFormToServer(formData);
    const modal = document.getElementById('successModal');
    if (modal) modal.style.display = 'flex';
    form.reset();
  } catch (error) {
    alert('Senden fehlgeschlagen. Bitte erneut versuchen.');
  }
}

const formNode = document.getElementById('multiStepForm');
if (formNode) {
  formNode.noValidate = true;
  formNode.addEventListener('submit', (event) => {
    event.preventDefault();
    sendEmail();
  });
}

window.validateQuoteStep = function validateQuoteStep(stepIndex) {
  const form = document.getElementById('multiStepForm');
  if (!form) return true;

  const steps = Array.from(form.querySelectorAll('.step'));
  const step = steps[stepIndex];
  if (!step) return true;

  const requiredGroups = new Set();
  const requiredFields = Array.from(step.querySelectorAll('[required]'));
  const firstInvalid = requiredFields.find((field) => {
    if (field.type === 'radio') {
      if (requiredGroups.has(field.name)) return false;
      requiredGroups.add(field.name);
      const groupChecked = step.querySelector(`input[type="radio"][name="${field.name}"]:checked`);
      return !groupChecked;
    }
    return !field.checkValidity();
  });

  if (!firstInvalid) return true;
  firstInvalid.reportValidity();
  firstInvalid.focus();
  return false;
};

const closeModalBtn = document.getElementById('closeModal');
if (closeModalBtn) {
  closeModalBtn.addEventListener('click', () => {
    const modal = document.getElementById('successModal');
    if (modal) modal.style.display = 'none';
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileDrawerClose = document.getElementById('mobileDrawerClose');
  const mobileDrawerLinks = mobileDrawer ? mobileDrawer.querySelectorAll('a') : [];

  if (mobileMenuBtn && mobileDrawer) {
    const closeDrawer = () => {
      mobileMenuBtn.classList.remove('is-active');
      mobileDrawer.classList.remove('is-open');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
      mobileDrawer.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('menu-open');
    };

    const openDrawer = () => {
      mobileMenuBtn.classList.add('is-active');
      mobileDrawer.classList.add('is-open');
      mobileMenuBtn.setAttribute('aria-expanded', 'true');
      mobileDrawer.setAttribute('aria-hidden', 'false');
      document.body.classList.add('menu-open');
    };

    const toggleDrawer = () => {
      if (mobileDrawer.classList.contains('is-open')) {
        closeDrawer();
      } else {
        openDrawer();
      }
    };

    mobileMenuBtn.addEventListener('click', toggleDrawer);
    if (mobileDrawerClose) mobileDrawerClose.addEventListener('click', closeDrawer);

    mobileDrawerLinks.forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });

    document.addEventListener('click', (event) => {
      if (!mobileDrawer.classList.contains('is-open')) return;
      if (mobileDrawer.contains(event.target) || mobileMenuBtn.contains(event.target)) return;
      closeDrawer();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeDrawer();
    });
  }

  const leadPopup = document.getElementById('leadPopup');
  const leadForm = document.getElementById('leadPopupForm');
  const leadOpenBtns = document.querySelectorAll('.js-open-lead-form');
  const leadCloseBtns = leadPopup ? leadPopup.querySelectorAll('[data-lead-close]') : [];

  if (leadPopup && leadForm) {
    const openLeadPopup = () => {
      leadPopup.classList.add('is-open');
      leadPopup.setAttribute('aria-hidden', 'false');
      document.body.classList.add('lead-open');
    };

    const closeLeadPopup = () => {
      leadPopup.classList.remove('is-open');
      leadPopup.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('lead-open');
    };

    leadOpenBtns.forEach((btn) => {
      btn.addEventListener('click', (event) => {
        event.preventDefault();
        openLeadPopup();
      });
    });

    leadCloseBtns.forEach((btn) => {
      btn.addEventListener('click', closeLeadPopup);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && leadPopup.classList.contains('is-open')) closeLeadPopup();
    });

    leadForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const fullName = String(leadForm.fullName.value || '').trim();
      const mobile = String(leadForm.mobile.value || '').trim();
      const comment = String(leadForm.comment.value || '').trim();
      if (!fullName || !mobile) return;
      if (!/^\d{8,15}$/.test(mobile)) {
        alert('Bitte Mobilnummer nur mit Ziffern eingeben.');
        return;
      }

      const popupData = new FormData();
      popupData.append('fullName', fullName);
      popupData.append('PhoneNumber', mobile);
      popupData.append('comment', comment);
      popupData.append('form_source', 'popup_quick');

      sendFormToServer(popupData)
        .then(() => {
          closeLeadPopup();
          leadForm.reset();
          const modal = document.getElementById('successModal');
          if (modal) {
            modal.style.display = 'flex';
          } else {
            alert('Anfrage gesendet. Wir melden uns kurzfristig.');
          }
        })
        .catch(() => {
          alert('Senden fehlgeschlagen. Bitte erneut versuchen.');
        });
    });
  }

  const faqList = document.getElementById('faqList');
  if (faqList) {
    const faqItems = Array.from(faqList.querySelectorAll('.faq-item'));
    faqItems.forEach((item) => {
      const button = item.querySelector('.faq-question');
      if (!button) return;
      button.addEventListener('click', () => {
        const isOpen = item.classList.contains('is-open');
        faqItems.forEach((node) => {
          node.classList.remove('is-open');
          const nodeBtn = node.querySelector('.faq-question');
          if (nodeBtn) nodeBtn.setAttribute('aria-expanded', 'false');
        });
        if (!isOpen) {
          item.classList.add('is-open');
          button.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  const reviewSlider = document.getElementById('reviewSlider');
  if (reviewSlider) {
    const reviewTrack = document.getElementById('reviewTrack');
    const reviewDotsWrap = document.getElementById('reviewDots');
    const reviewPrevBtn = reviewSlider.querySelector('.review-prev');
    const reviewNextBtn = reviewSlider.querySelector('.review-next');
    const reviewCards = reviewTrack ? Array.from(reviewTrack.querySelectorAll('.review-card')) : [];
    let reviewIndex = 0;
    let reviewTimer = null;

    const getPerView = () => {
      if (window.innerWidth <= 640) return 1;
      if (window.innerWidth <= 1020) return 2;
      return 3;
    };

    const isMobileReview = () => window.innerWidth <= 640;

    const getStepWidth = () => {
      if (!reviewCards.length) return 0;
      const gap = parseFloat(window.getComputedStyle(reviewTrack).gap || '0');
      return reviewCards[0].getBoundingClientRect().width + gap;
    };

    const getMaxIndex = () => Math.max(0, reviewCards.length - getPerView());

    const buildDots = () => {
      if (!reviewDotsWrap) return;
      const count = getMaxIndex() + 1;
      reviewDotsWrap.innerHTML = '';
      for (let i = 0; i < count; i += 1) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'review-dot';
        dot.setAttribute('aria-label', `Bewertung ${i + 1}`);
        dot.addEventListener('click', () => {
          reviewIndex = i;
          renderReviewSlider();
          restartAutoSlide();
        });
        reviewDotsWrap.appendChild(dot);
      }
    };

    const renderReviewSlider = () => {
      const maxIndex = getMaxIndex();
      const stepWidth = getStepWidth();
      if (reviewIndex > maxIndex) reviewIndex = maxIndex;
      if (reviewIndex < 0) reviewIndex = 0;
      if (reviewTrack) reviewTrack.style.transform = `translateX(${-reviewIndex * stepWidth}px)`;
      if (reviewPrevBtn) reviewPrevBtn.disabled = reviewIndex === 0;
      if (reviewNextBtn) reviewNextBtn.disabled = reviewIndex === maxIndex;
      if (reviewDotsWrap) {
        Array.from(reviewDotsWrap.children).forEach((dot, idx) => {
          dot.classList.toggle('active', idx === reviewIndex);
        });
      }
    };

    const nextReview = () => {
      const maxIndex = getMaxIndex();
      reviewIndex = reviewIndex >= maxIndex ? 0 : reviewIndex + 1;
      renderReviewSlider();
    };

    const prevReview = () => {
      const maxIndex = getMaxIndex();
      reviewIndex = reviewIndex <= 0 ? maxIndex : reviewIndex - 1;
      renderReviewSlider();
    };

    const stopAutoSlide = () => {
      if (!reviewTimer) return;
      window.clearInterval(reviewTimer);
      reviewTimer = null;
    };

    const startAutoSlide = () => {
      stopAutoSlide();
      if (isMobileReview()) return;
      reviewTimer = window.setInterval(nextReview, 10000);
    };

    const restartAutoSlide = () => {
      startAutoSlide();
    };

    if (reviewPrevBtn) {
      reviewPrevBtn.addEventListener('click', () => {
        prevReview();
        restartAutoSlide();
      });
    }

    if (reviewNextBtn) {
      reviewNextBtn.addEventListener('click', () => {
        nextReview();
        restartAutoSlide();
      });
    }

    reviewSlider.addEventListener('mouseenter', stopAutoSlide);
    reviewSlider.addEventListener('mouseleave', startAutoSlide);
    reviewSlider.addEventListener('focusin', stopAutoSlide);
    reviewSlider.addEventListener('focusout', startAutoSlide);

    let touchStartX = 0;
    let touchEndX = 0;
    const reviewViewport = reviewSlider.querySelector('.review-viewport');
    if (reviewViewport) {
      reviewViewport.addEventListener('touchstart', (event) => {
        touchStartX = event.changedTouches[0].clientX;
      }, { passive: true });

      reviewViewport.addEventListener('touchend', (event) => {
        touchEndX = event.changedTouches[0].clientX;
        const deltaX = touchStartX - touchEndX;
        if (Math.abs(deltaX) < 40) return;
        if (deltaX > 0) {
          nextReview();
        } else {
          prevReview();
        }
        restartAutoSlide();
      }, { passive: true });
    }

    window.addEventListener('resize', () => {
      buildDots();
      renderReviewSlider();
    });

    buildDots();
    renderReviewSlider();
    startAutoSlide();
  }

  const revealNodes = document.querySelectorAll('[data-reveal]');
  if (revealNodes.length) {
    revealNodes.forEach((node, index) => {
      node.style.transitionDelay = `${Math.min(index * 80, 360)}ms`;
    });

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('reveal-active');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.18, rootMargin: '0px 0px -8% 0px' });

    revealNodes.forEach((node) => revealObserver.observe(node));
  }

  const galleryImages = Array.from(document.querySelectorAll('.gallery img'));
  const lightbox = document.getElementById('galleryLightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxStrip = document.getElementById('lightboxStrip');
  const closeBtn = lightbox ? lightbox.querySelector('.lightbox-close') : null;
  const prevBtn = lightbox ? lightbox.querySelector('.lightbox-prev') : null;
  const nextBtn = lightbox ? lightbox.querySelector('.lightbox-next') : null;
  let activeIndex = 0;

  if (!galleryImages.length || !lightbox || !lightboxImage || !lightboxStrip || !closeBtn || !prevBtn || !nextBtn) return;

  const stripThumbs = galleryImages.map((img, index) => {
    const thumb = document.createElement('img');
    thumb.src = img.src;
    thumb.alt = img.alt || `Gallery ${index + 1}`;
    thumb.className = 'lightbox-thumb';
    thumb.addEventListener('click', () => {
      activeIndex = index;
      updateLightboxView();
    });
    lightboxStrip.appendChild(thumb);
    return thumb;
  });

  const updateStrip = () => {
    stripThumbs.forEach((thumb, idx) => {
      thumb.classList.toggle('active', idx === activeIndex);
    });
    stripThumbs[activeIndex].scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  };

  const updateLightboxView = () => {
    lightboxImage.src = galleryImages[activeIndex].src;
    updateStrip();
  };

  const openLightbox = (index) => {
    activeIndex = index;
    updateLightboxView();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  };

  const showPrev = () => {
    activeIndex = (activeIndex - 1 + galleryImages.length) % galleryImages.length;
    updateLightboxView();
  };

  const showNext = () => {
    activeIndex = (activeIndex + 1) % galleryImages.length;
    updateLightboxView();
  };

  galleryImages.forEach((img, index) => {
    img.addEventListener('click', () => openLightbox(index));
  });

  closeBtn.addEventListener('click', closeLightbox);
  prevBtn.addEventListener('click', showPrev);
  nextBtn.addEventListener('click', showNext);

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (event) => {
    if (!lightbox.classList.contains('active')) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') showPrev();
    if (event.key === 'ArrowRight') showNext();
  });
});
