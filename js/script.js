async function resizeImage(file, maxSizeInKB, maxWidth) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = function(event) {
      const img = new Image();
      img.onload = function() {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        let width = img.width;
        let height = img.height;
        if (width > maxWidth) {
          height *= maxWidth / width;
          width = maxWidth;
        }

        canvas.width = width;
        canvas.height = height;

        const maxFileSize = maxSizeInKB * 1024;
        let quality = 1;
        let resizedDataUrl;

        const compressImage = () => {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, width, height);
          resizedDataUrl = canvas.toDataURL('image/jpeg', quality);
          quality -= 0.1;
          return resizedDataUrl.length <= maxFileSize;
        };

        let isCompressed = compressImage();
        while (!isCompressed && quality > 0) {
          isCompressed = compressImage();
        }

        if (!isCompressed) {
          reject(new Error('Cannot resize image below the specified size.'));
          return;
        }

        fetch(resizedDataUrl)
          .then((res) => res.blob())
          .then((blob) => resolve(new File([blob], file.name, { type: 'image/jpeg' })))
          .catch(reject);
      };
      img.onerror = reject;
      img.src = event.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function uploadImage(imageFile) {
  const apiKey = '64268e112b3233e2c5fd8233252c1a65';
  const formData = new FormData();
  formData.append('image', imageFile);

  const response = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
    method: 'POST',
    body: formData
  });

  if (!response.ok) {
    throw new Error('Failed to upload image: ' + response.statusText);
  }

  const data = await response.json();
  if (!data || !data.data || !data.data.url) {
    throw new Error('Invalid response from image upload service');
  }

  return data.data.url;
}

async function sendEmail() {
  const form = document.getElementById('multiStepForm');
  if (!form) return;

  const formData = new FormData(form);
  const formObj = {};

  const imageFile = formData.get('uploadPhotos');

  if (imageFile && imageFile.size > 0) {
    try {
      const resizedImage = await resizeImage(imageFile, 45, 400);
      const imageUrl = await uploadImage(resizedImage);
      formObj.uploadPhotos = imageUrl;
    } catch (error) {
      alert('Foto konnte nicht verarbeitet werden. Bitte erneut versuchen.');
      return;
    }
  }

  formData.forEach((value, key) => {
    if (key !== 'uploadPhotos') {
      formObj[key] = value;
    }
  });

  emailjs.send('service_emailjs_dn', 'template_x0xmahc', formObj)
    .then(() => {
      const modal = document.getElementById('successModal');
      if (modal) modal.style.display = 'flex';
      form.reset();
    })
    .catch(() => {
      alert('Senden fehlgeschlagen. Bitte erneut versuchen.');
    });
}

const formNode = document.getElementById('multiStepForm');
if (formNode) {
  formNode.addEventListener('submit', (event) => {
    event.preventDefault();
    sendEmail();
  });
}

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
      const formData = new FormData(leadForm);
      const fullName = String(formData.get('fullName') || '').trim();
      const mobile = String(formData.get('mobile') || '').trim();
      const comment = String(formData.get('comment') || '').trim();
      if (!fullName || !mobile) return;

      const subject = encodeURIComponent(`Neue Anfrage von ${fullName}`);
      const body = encodeURIComponent(
        `FullName: ${fullName}\nMobilnummer: ${mobile}\nKommentar: ${comment || '-'}\nQuelle: Website Popup-Form`
      );
      window.location.href = `mailto:drawnoob@gmail.com?subject=${subject}&body=${body}`;
      closeLeadPopup();
      leadForm.reset();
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
      reviewTimer = window.setInterval(nextReview, 4500);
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
