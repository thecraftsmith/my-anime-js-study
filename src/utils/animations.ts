import { animate, stagger, createTimeline } from 'animejs';

// Clamp connections to get appropriate size and color
export function clampConnections(connections: number) {
  const normalized = Math.min(Math.max(connections, 0), 100);
  
  if (normalized < 25) {
    return { size: 0.8, colorClass: 'bg-blue-400 dark:bg-blue-500' };
  } else if (normalized < 50) {
    return { size: 0.95, colorClass: 'bg-green-400 dark:bg-green-500' };
  } else if (normalized < 75) {
    return { size: 1.05, colorClass: 'bg-yellow-400 dark:bg-yellow-500' };
  } else {
    return { size: 1.15, colorClass: 'bg-orange-400 dark:bg-orange-500' };
  }
}

// Mount animation for cards with stagger
export function mountCards(selector: string, reduced: boolean = false) {
  if (reduced) {
    // Simple fade in for reduced motion
    animate({
      targets: selector,
      opacity: [0, 1],
      duration: 200,
      easing: 'linear'
    });
    return;
  }

  animate({
    targets: selector,
    opacity: [0, 1],
    translateY: [20, 0],
    scale: [0.95, 1],
    duration: 450,
    delay: stagger(60),
    easing: 'spring(1, 80, 10, 0)'
  });
}

// Pulse animation for indicator dot
export function pulseDot(element: HTMLElement, reduced: boolean = false) {
  if (reduced) return;
  
  animate({
    targets: element,
    scale: [1, 1.08, 1],
    duration: 300,
    easing: 'spring(1, 80, 10, 0)'
  });
}

// Number tween animation
export function tweenNumber(
  element: HTMLElement,
  from: number,
  to: number,
  duration: number = 800,
  reduced: boolean = false
) {
  if (reduced) {
    element.textContent = to.toString();
    return;
  }

  const obj = { value: from };
  
  animate({
    targets: obj,
    value: to,
    duration: duration,
    easing: 'easeOutExpo',
    round: 1,
    update: () => {
      element.textContent = Math.floor(obj.value).toString();
    }
  });
}

// Card hover animation
export function animateCardHover(element: HTMLElement, reduced: boolean = false) {
  if (reduced) return;
  
  animate({
    targets: element,
    translateY: -2,
    duration: 160,
    easing: 'easeOutQuad'
  });
}

// Card hover leave animation  
export function animateCardLeave(element: HTMLElement, reduced: boolean = false) {
  if (reduced) return;
  
  animate({
    targets: element,
    translateY: 0,
    duration: 160,
    easing: 'easeOutQuad'
  });
}

// Stream count hover animation
export function animateStreamHover(element: HTMLElement, reduced: boolean = false) {
  if (reduced) return;
  
  animate({
    targets: element,
    translateY: -2,
    opacity: 0.9,
    duration: 120,
    easing: 'easeOutQuad'
  });
}

// Stream count leave animation
export function animateStreamLeave(element: HTMLElement, reduced: boolean = false) {
  if (reduced) return;
  
  animate({
    targets: element,
    translateY: 0,
    opacity: 1,
    duration: 120,
    easing: 'easeOutQuad'
  });
}

// Value update animation
export function animateValueUpdate(element: HTMLElement, reduced: boolean = false) {
  if (reduced) return;
  
  animate({
    targets: element,
    scale: [1, 0.95, 1.05, 1],
    duration: 400,
    easing: 'spring(1, 80, 10, 0)'
  });
}