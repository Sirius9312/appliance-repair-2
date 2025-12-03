class ApplianceRepair {
  dataJsSelectors = {
    htmlPage: '[data-js-page]',

    burgerMenuOpenCloseButton: '[data-js-button-open-close-burger-menu]',
    burgerMenu: '[data-js-burger-menu]',
    burgerMenuLink: '[data-js-burger-menu-link]',
    burgerMenuBookNowButton: '[data-js-book-now-button-burger-menu]',
    faqButtonOpenCloseQuestionAnswer: '[data-js-button-open-close-question]',
    faqQuestionContainer: '[data-js-question-container]',
    faqQuestionTitle: '[data-js-question-title]',
    faqAnswer: '[data-js-answer]',
    reviewsSection: '[data-js-reviews]',
    reviewsCarouselFrame: '[data-js-review-carousel-frame]',
    reviewCarouselList: '[data-js-review-carousel-list]',
    reviewCarouselItem: '[data-js-review-item]',
    reviewsButtonsContainer: '[data-js-reviews-carousel-buttons-container]',
    reviewsLeftCarouselButton: '[data-js-reviews-left-carousel-button]',
    reviewsRightCarouselButton: '[data-js-reviews-right-carousel-button]',
    worksSection: '[data-js-works]',
    worksCarouselFrame: '[data-js-work-carousel-frame]',
    workCarouselItem: '[data-js-work-item]',
    worksButtonsContainer: '[data-js-works-carousel-buttons-container]',
    worksLeftCarouselButton: '[data-js-works-left-carousel-button]',
    worksRightCarouselButton: '[data-js-works-right-carousel-button]',
  }

  addRemoveSelectors = {
    padeHidden: 'page--hidden',
    burgerMenuOpen: 'page__burger-menu--open',
    iconActiveLeftCarouselButton: 'icon--left-carousel-active',
    iconNotActiveLeftCarouselButton: 'icon--left-carousel-not-active',
    iconActiveRightCarouselButton: 'icon--right-carousel-active',
    iconNotActiveRightCarouselButton: 'icon--right-carousel-not-active',
    carouselButtonsHide: 'carousel-buttons--hide',
    iconOpenFaq: 'icon--faq-is-open',
    iconCloseFaq: 'icon--faq-is-close',
    titleFaqIsOpen: 'faq__question-title--is-open',
  }
  
  movingReviewsCarousel = 0;
  endingMovingReviewsCarousel = [...document.querySelectorAll(this.dataJsSelectors.reviewCarouselItem)].length - (document.querySelector(this.dataJsSelectors.reviewsCarouselFrame).offsetWidth / document.querySelector(this.dataJsSelectors.reviewCarouselItem).offsetWidth);
  startX = 0;
  deltaX = 0;
  isDraging = false;

  movingWorksCarousel = 0;
  endingMovingWorksCarousel = [...document.querySelectorAll(this.dataJsSelectors.workCarouselItem)].length - (document.querySelector(this.dataJsSelectors.worksCarouselFrame).offsetWidth / document.querySelector(this.dataJsSelectors.workCarouselItem).offsetWidth);

  constructor () {
    this.bindEvents();
    this.#hideCarouselButtons();
  }

  onMobileMedia (e) {
    if (e.matches) {
      this.#hideCarouselButtons();
      this.#mediaQueriesForReviews();
      this.#mediaQueriesForWorks();
    }
  }

  onTabletMedia (e) {
    if (e.matches) {
      this.#hideCarouselButtons();
      this.#mediaQueriesForReviews();
      this.#mediaQueriesForWorks();
    }
  }

  onDesktopMedia (e) {
    if (e.matches) {
      this.#hideCarouselButtons();
      this.#mediaQueriesForReviews();
      this.#mediaQueriesForWorks();
    }
  }

  #mediaQueriesForReviews () {
    this.movingReviewsCarousel = 0;
    this.endingMovingReviewsCarousel = [...document.querySelectorAll(this.dataJsSelectors.reviewCarouselItem)].length - (document.querySelector(this.dataJsSelectors.reviewsCarouselFrame).offsetWidth / document.querySelector(this.dataJsSelectors.reviewCarouselItem).offsetWidth);
    this.startX = 0;
    this.deltaX = 0;
    this.isDraging = false;

    this.#moveReviewsCarousel(
      document.querySelector(this.dataJsSelectors.reviewCarouselList),
      document.querySelector(this.dataJsSelectors.reviewCarouselItem).offsetWidth,
      this.movingReviewsCarousel,
    );
    
    this.#startPositionLeftCarouselButton(this.dataJsSelectors.reviewsLeftCarouselButton,  this.addRemoveSelectors.iconActiveLeftCarouselButton, this.addRemoveSelectors.iconNotActiveLeftCarouselButton);
    this.#startPositionRightCarouselButton(this.dataJsSelectors.reviewsRightCarouselButton, this.addRemoveSelectors.iconActiveRightCarouselButton, this.addRemoveSelectors.iconNotActiveRightCarouselButton);
  }

  #mediaQueriesForWorks () {
    this.movingWorksCarousel = 0;
    this.endingMovingWorksCarousel = [...document.querySelectorAll(this.dataJsSelectors.workCarouselItem)].length - (document.querySelector(this.dataJsSelectors.worksCarouselFrame).offsetWidth / document.querySelector(this.dataJsSelectors.workCarouselItem).offsetWidth);

    this.#movingCarousel(
      [...document.querySelectorAll(this.dataJsSelectors.workCarouselItem)],
      document.querySelector(this.dataJsSelectors.workCarouselItem).offsetWidth,
      this.movingWorksCarousel,
    );

    this.#startPositionLeftCarouselButton(this.dataJsSelectors.worksLeftCarouselButton, this.addRemoveSelectors.iconActiveLeftCarouselButton, this.addRemoveSelectors.iconNotActiveLeftCarouselButton);
    this.#startPositionRightCarouselButton(this.dataJsSelectors.worksRightCarouselButton, this.addRemoveSelectors.iconActiveRightCarouselButton, this.addRemoveSelectors.iconNotActiveRightCarouselButton);
  }

  #hideCarouselButtons() {
    if ([...document.querySelectorAll(this.dataJsSelectors.reviewCarouselItem)].length <= (document.querySelector(this.dataJsSelectors.reviewsCarouselFrame).offsetWidth / document.querySelector(this.dataJsSelectors.reviewCarouselItem).offsetWidth)) {
      document.querySelector(this.dataJsSelectors.reviewsButtonsContainer).classList.add(this.addRemoveSelectors.carouselButtonsHide);
    } else {
      document.querySelector(this.dataJsSelectors.reviewsButtonsContainer).classList.remove(this.addRemoveSelectors.carouselButtonsHide);
    }

    if ([...document.querySelectorAll(this.dataJsSelectors.workCarouselItem)].length <= (document.querySelector(this.dataJsSelectors.worksCarouselFrame).offsetWidth / document.querySelector(this.dataJsSelectors.workCarouselItem).offsetWidth)) {
      document.querySelector(this.dataJsSelectors.worksButtonsContainer).classList.add(this.addRemoveSelectors.carouselButtonsHide);
    } else {
      document.querySelector(this.dataJsSelectors.worksButtonsContainer).classList.remove(this.addRemoveSelectors.carouselButtonsHide);
    }
  }

  #startPositionLeftCarouselButton(buttonSelector, activeIcon, notActiveIcon) {
    document.querySelector(buttonSelector).classList.remove(notActiveIcon);
    document.querySelector(buttonSelector).classList.remove(activeIcon);
    document.querySelector(buttonSelector).classList.add(notActiveIcon);
  }

  #startPositionRightCarouselButton(buttonSelector, activeIcon, notActiveIcon) {
    document.querySelector(buttonSelector).classList.remove(notActiveIcon);
    document.querySelector(buttonSelector).classList.remove(activeIcon);
    document.querySelector(buttonSelector).classList.add(activeIcon);
  }

  onClick (e) {
    //OPEN AND CLOSE B URGER MENU
    if (e.target.matches(this.dataJsSelectors.burgerMenuOpenCloseButton)) {
      document.querySelector(this.dataJsSelectors.htmlPage).classList.toggle(this.addRemoveSelectors.padeHidden);
      document.querySelector(this.dataJsSelectors.burgerMenu).classList.toggle(this.addRemoveSelectors.burgerMenuOpen);
    }

    //CLOSE BURGER MENU AFTER CHOSE
    if (e.target.matches(this.dataJsSelectors.burgerMenuLink)) {
      document.querySelector(this.dataJsSelectors.htmlPage).classList.remove(this.addRemoveSelectors.padeHidden);
      document.querySelector(this.dataJsSelectors.burgerMenu).classList.remove(this.addRemoveSelectors.burgerMenuOpen);
    }

    //CLOSE BURGER MENU AFTER CLICK BOOK MENU BUTTON

    if (e.target.matches(this.dataJsSelectors.burgerMenuBookNowButton)) {
      document.querySelector(this.dataJsSelectors.htmlPage).classList.remove(this.addRemoveSelectors.padeHidden);
      document.querySelector(this.dataJsSelectors.burgerMenu).classList.remove(this.addRemoveSelectors.burgerMenuOpen);
    }

    //OPEN AND CLOSE FAQ ANSWERS ON QUESTIONS (FAQ)

    //CLICK ON ARROW
    if (e.target.matches(this.dataJsSelectors.faqButtonOpenCloseQuestionAnswer) && e.target.closest(this.dataJsSelectors.faqQuestionContainer)) {
      this.#faqOpenCloseFunction(
        e.target.closest(this.dataJsSelectors.faqQuestionContainer).querySelector(this.dataJsSelectors.faqQuestionTitle),
        e.target,
        e.target.closest(this.dataJsSelectors.faqQuestionContainer).querySelector(this.dataJsSelectors.faqAnswer)
      );
    }

    //CLICK ON QUESTION BLOCK
    if (e.target.matches(this.dataJsSelectors.faqQuestionContainer)) {
      this.#faqOpenCloseFunction(
        e.target.querySelector(this.dataJsSelectors.faqQuestionTitle),
        e.target.querySelector(this.dataJsSelectors.faqButtonOpenCloseQuestionAnswer),
        e.target.querySelector(this.dataJsSelectors.faqAnswer)
      );
    }

    //CLICK ON TITLE
    if (e.target.matches(this.dataJsSelectors.faqQuestionTitle) && e.target.closest(this.dataJsSelectors.faqQuestionContainer)) {
      this.#faqOpenCloseFunction(
        e.target,
        e.target.closest(this.dataJsSelectors.faqQuestionContainer).querySelector(this.dataJsSelectors.faqButtonOpenCloseQuestionAnswer),
        e.target.closest(this.dataJsSelectors.faqQuestionContainer).querySelector(this.dataJsSelectors.faqAnswer),
      );
    }

    //CLICK ON ANSWER
    if (e.target.matches(this.dataJsSelectors.faqAnswer) && e.target.closest(this.dataJsSelectors.faqQuestionContainer)) {
      e.target.closest(this.dataJsSelectors.faqQuestionContainer).querySelector(this.dataJsSelectors.faqButtonOpenCloseQuestionAnswer).classList.remove(this.addRemoveSelectors.iconOpenFaq);
      e.target.closest(this.dataJsSelectors.faqQuestionContainer).querySelector(this.dataJsSelectors.faqButtonOpenCloseQuestionAnswer).classList.add(this.addRemoveSelectors.iconCloseFaq)

      e.target.closest(this.dataJsSelectors.faqQuestionContainer).querySelector(this.dataJsSelectors.faqQuestionTitle).classList.toggle(this.addRemoveSelectors.titleFaqIsOpen);

      e.target.closest(this.dataJsSelectors.faqQuestionContainer).querySelector(this.dataJsSelectors.faqAnswer).style.padding = '0';
      e.target.closest(this.dataJsSelectors.faqQuestionContainer).querySelector(this.dataJsSelectors.faqAnswer).style.height = null;
    }

    
    //LEFT REVIEWS CAROUSEL BUTTON

    if (e.target.matches(this.dataJsSelectors.reviewsLeftCarouselButton) && e.target.closest(this.dataJsSelectors.reviewsSection)) {
      if (this.movingReviewsCarousel === 0) return;

      this.movingReviewsCarousel--;

      if (this.movingReviewsCarousel === 0) {
        e.target.classList.remove(this.addRemoveSelectors.iconActiveLeftCarouselButton);
        e.target.classList.add(this.addRemoveSelectors.iconNotActiveLeftCarouselButton);
      }

      if (this.movingReviewsCarousel < this.endingMovingReviewsCarousel) {
        e.target.closest(this.dataJsSelectors.reviewsSection).querySelector(this.dataJsSelectors.reviewsRightCarouselButton).classList.remove(this.addRemoveSelectors.iconNotActiveRightCarouselButton);
        e.target.closest(this.dataJsSelectors.reviewsSection).querySelector(this.dataJsSelectors.reviewsRightCarouselButton).classList.add(this.addRemoveSelectors.iconActiveRightCarouselButton);
      }

      this.#moveReviewsCarousel(
        e.target.closest(this.dataJsSelectors.reviewsSection).querySelector(this.dataJsSelectors.reviewCarouselList),
        e.target.closest(this.dataJsSelectors.reviewsSection).querySelector(this.dataJsSelectors.reviewCarouselItem).offsetWidth,
        this.movingReviewsCarousel,
      );
    }

    //RIGHT REVIEWS CAROUSEL BUTTON
    if (e.target.matches(this.dataJsSelectors.reviewsRightCarouselButton) && e.target.closest(this.dataJsSelectors.reviewsSection)) {
      if (this.movingReviewsCarousel === this.endingMovingReviewsCarousel) return;

      this.movingReviewsCarousel++;

      if (this.movingReviewsCarousel === this.endingMovingReviewsCarousel) {
        e.target.classList.remove(this.addRemoveSelectors.iconActiveRightCarouselButton);
        e.target.classList.add(this.addRemoveSelectors.iconNotActiveRightCarouselButton);
      }

      if (this.movingReviewsCarousel > 0) {
        e.target.closest(this.dataJsSelectors.reviewsSection).querySelector(this.dataJsSelectors.reviewsLeftCarouselButton).classList.remove(this.addRemoveSelectors.iconNotActiveLeftCarouselButton);
        e.target.closest(this.dataJsSelectors.reviewsSection).querySelector(this.dataJsSelectors.reviewsLeftCarouselButton).classList.add(this.addRemoveSelectors.iconActiveLeftCarouselButton);
      }

      this.#moveReviewsCarousel(
        e.target.closest(this.dataJsSelectors.reviewsSection).querySelector(this.dataJsSelectors.reviewCarouselList),
        e.target.closest(this.dataJsSelectors.reviewsSection).querySelector(this.dataJsSelectors.reviewCarouselItem).offsetWidth,
        this.movingReviewsCarousel,
      );
    }

    //LEFT WORKS CAROUSEL BUTTON
    if (e.target.matches(this.dataJsSelectors.worksLeftCarouselButton) && e.target.closest(this.dataJsSelectors.worksSection)) {
      if (this.movingWorksCarousel === 0) return;

      this.movingWorksCarousel--;

      if (this.movingWorksCarousel === 0) {
        e.target.classList.remove(this.addRemoveSelectors.iconActiveLeftCarouselButton);
        e.target.classList.add(this.addRemoveSelectors.iconNotActiveLeftCarouselButton);
      }

      if (this.movingWorksCarousel < this.endingMovingWorksCarousel) {
        e.target.closest(this.dataJsSelectors.worksSection).querySelector(this.dataJsSelectors.worksRightCarouselButton).classList.remove(this.addRemoveSelectors.iconNotActiveRightCarouselButton);
        e.target.closest(this.dataJsSelectors.worksSection).querySelector(this.dataJsSelectors.worksRightCarouselButton).classList.add(this.addRemoveSelectors.iconActiveRightCarouselButton);
      }

      this.#movingCarousel(
        [...e.target.closest(this.dataJsSelectors.worksSection).querySelectorAll(this.dataJsSelectors.workCarouselItem)],
        e.target.closest(this.dataJsSelectors.worksSection).querySelector(this.dataJsSelectors.workCarouselItem).offsetWidth,
        this.movingWorksCarousel,
      );
    }

    //RIGHT WORKS CAROUSEL BUTTON
    if (e.target.matches(this.dataJsSelectors.worksRightCarouselButton) && e.target.closest(this.dataJsSelectors.worksSection)) {
      if (this.movingWorksCarousel === this.endingMovingWorksCarousel) return;

      this.movingWorksCarousel++;

      if (this.movingWorksCarousel === this.endingMovingWorksCarousel) {
        e.target.classList.remove(this.addRemoveSelectors.iconActiveRightCarouselButton);
        e.target.classList.add(this.addRemoveSelectors.iconNotActiveRightCarouselButton);
      }

      if (this.movingWorksCarousel > 0) {
        e.target.closest(this.dataJsSelectors.worksSection).querySelector(this.dataJsSelectors.worksLeftCarouselButton).classList.remove(this.addRemoveSelectors.iconNotActiveLeftCarouselButton);
        e.target.closest(this.dataJsSelectors.worksSection).querySelector(this.dataJsSelectors.worksLeftCarouselButton).classList.add(this.addRemoveSelectors.iconActiveLeftCarouselButton);
      }

      this.#movingCarousel(
        [...e.target.closest(this.dataJsSelectors.worksSection).querySelectorAll(this.dataJsSelectors.workCarouselItem)],
        e.target.closest(this.dataJsSelectors.worksSection).querySelector(this.dataJsSelectors.workCarouselItem).offsetWidth,
        this.movingWorksCarousel,
      );
    }
  }

  onTouchStartReviews (e) {
    this.startX = e.touches[0].clientX;
    this.isDraging = true;
    document.querySelector(this.dataJsSelectors.reviewCarouselList).style.transition = 'none';
  }

  onTouchMoveReviews (e) {
    if (!this.isDraging) return;

    let moveX = e.touches[0].clientX;
    this.deltaX = moveX - this.startX;

    let translate = -this.movingReviewsCarousel * document.querySelector(this.dataJsSelectors.reviewCarouselItem).offsetWidth + this.deltaX;

    document.querySelector(this.dataJsSelectors.reviewCarouselList).style.transform = `translateX(${translate}px)`;
  }

  onTouchEndReviews () {
    this.isDraging = false;
      document.querySelector(this.dataJsSelectors.reviewCarouselList).style.transition = 'transform 0.4s ease';

      if (Math.abs(this.deltaX) > 50) {
        if (this.deltaX < 0 && this.movingReviewsCarousel < this.endingMovingReviewsCarousel) {
          this.movingReviewsCarousel++;
        }

        if (this.deltaX > 0 && this.movingReviewsCarousel > 0) {
          this.movingReviewsCarousel--;
        }
      }

    this.#moveReviewsCarousel(
      document.querySelector(this.dataJsSelectors.reviewCarouselList),
      document.querySelector(this.dataJsSelectors.reviewCarouselItem).offsetWidth,
      this.movingReviewsCarousel,
    );

    if (this.movingReviewsCarousel === 0) {
      document.querySelector(this.dataJsSelectors.reviewsLeftCarouselButton).classList.remove(this.addRemoveSelectors.iconActiveLeftCarouselButton);
      document.querySelector(this.dataJsSelectors.reviewsLeftCarouselButton).classList.add(this.addRemoveSelectors.iconNotActiveLeftCarouselButton);
    }

    if (this.movingReviewsCarousel < this.endingMovingReviewsCarousel) {
      document.querySelector(this.dataJsSelectors.reviewsRightCarouselButton).classList.remove(this.addRemoveSelectors.iconNotActiveRightCarouselButton);
      document.querySelector(this.dataJsSelectors.reviewsRightCarouselButton).classList.add(this.addRemoveSelectors.iconActiveRightCarouselButton);
    }

    if (this.movingReviewsCarousel === this.endingMovingReviewsCarousel) {
      document.querySelector(this.dataJsSelectors.reviewsRightCarouselButton).classList.remove(this.addRemoveSelectors.iconActiveRightCarouselButton)
      document.querySelector(this.dataJsSelectors.reviewsRightCarouselButton).classList.add(this.addRemoveSelectors.iconNotActiveRightCarouselButton);
    }

    if (this.movingReviewsCarousel > 0) {
      document.querySelector(this.dataJsSelectors.reviewsLeftCarouselButton).classList.remove(this.addRemoveSelectors.iconNotActiveLeftCarouselButton);
      document.querySelector(this.dataJsSelectors.reviewsLeftCarouselButton).classList.add(this.addRemoveSelectors.iconActiveLeftCarouselButton);
    }
  }

  //FAQ OPEN CLOSE FUNCTION
  #faqOpenCloseFunction (title, buttonOpenClose, answer) {
    if (buttonOpenClose.classList.contains(this.addRemoveSelectors.iconOpenFaq)) {
      buttonOpenClose.classList.remove(this.addRemoveSelectors.iconOpenFaq);
      buttonOpenClose.classList.add(this.addRemoveSelectors.iconCloseFaq);

      title.classList.toggle(this.addRemoveSelectors.titleFaqIsOpen);

      answer.style.padding = '0';
      answer.style.height = null;

    } else {
      buttonOpenClose.classList.remove(this.addRemoveSelectors.iconCloseFaq);
      buttonOpenClose.classList.add(this.addRemoveSelectors.iconOpenFaq);

      title.classList.toggle(this.addRemoveSelectors.titleFaqIsOpen);

      answer.style.padding = '40px 0 0';
      answer.style.height = answer.scrollHeight + 'px';
    }
  }

  //MOVE REVIEWS CAROUSEL
  #moveReviewsCarousel (carouselList, carouselItemWidth, currentIndex) {
    carouselList.style.transform = `translateX(-${currentIndex * carouselItemWidth}px)`;
  }

  //MOVE WORKS CAROUSEL
  #movingCarousel (carouselItems, itemWidth, movingPosition) {
    for (let i = 0; i < carouselItems.length; i++) {
      carouselItems[i].style.transform = `translateX(-${itemWidth * movingPosition}px)`;
      carouselItems[i].style.transition = '500ms';
    }
  }

  bindEvents () {
    document.addEventListener('click', (e) => this.onClick(e));

    document.querySelector(this.dataJsSelectors.reviewCarouselList).addEventListener('touchstart', (e) => this.onTouchStartReviews(e));
    document.querySelector(this.dataJsSelectors.reviewCarouselList).addEventListener('touchmove', (e) => this.onTouchMoveReviews(e));
    document.querySelector(this.dataJsSelectors.reviewCarouselList).addEventListener('touchend', () => this.onTouchEndReviews());

    window.matchMedia('(min-width: 480px) and (max-width: 959px)').addEventListener('change', (e) => this.onMobileMedia(e));
    window.matchMedia('(min-width: 960px) and (max-width: 1439px)').addEventListener('change', (e) => this.onTabletMedia(e));
    window.matchMedia('(min-width: 1440px)').addEventListener('change', (e) => this.onDesktopMedia(e));
  }
}

new ApplianceRepair();
