/**
 * 3D Button System - JavaScript Controller
 * Handles button group selection and tab switching with smooth transitions
 */

document.addEventListener("DOMContentLoaded", () => {
  initializeButtons()
  initializeTabs()
})

/**
 * Initialize button group functionality
 * Ensures only one button per group can be active at a time
 */
function initializeButtons() {
  const buttons = document.querySelectorAll(".btn-3d")

  buttons.forEach((button) => {
    button.addEventListener("click", function (e) {
      e.preventDefault()

      // Get the group this button belongs to
      const group = this.getAttribute("data-group")

      if (group) {
        // Remove active class from all buttons in this group
        const groupButtons = document.querySelectorAll(`.btn-3d[data-group="${group}"]`)

        groupButtons.forEach((btn) => {
          btn.classList.remove("active")
        })

        // Add active class to clicked button
        this.classList.add("active")
      }
    })

    // Add keyboard support (Space/Enter to activate)
    button.addEventListener("keydown", function (e) {
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault()
        this.click()
      }
    })
  })
}

/**
 * Initialize tab functionality
 * Handles tab switching with smooth fade transitions
 */
function initializeTabs() {
  const tabButtons = document.querySelectorAll(".tab-btn")
  const tabPanels = document.querySelectorAll(".tab-panel")

  // Set first tab as active by default
  if (tabButtons.length > 0) {
    tabButtons[0].classList.add("active")
    const firstTabId = tabButtons[0].getAttribute("data-tab")
    const firstPanel = document.getElementById(firstTabId)
    if (firstPanel) {
      firstPanel.classList.add("active")
    }
  }

  // Add click handlers to tab buttons
  tabButtons.forEach((button) => {
    button.addEventListener("click", function (e) {
      e.preventDefault()

      const tabId = this.getAttribute("data-tab")

      // Remove active class from all buttons and panels
      tabButtons.forEach((btn) => btn.classList.remove("active"))
      tabPanels.forEach((panel) => panel.classList.remove("active"))

      // Add active class to clicked button and corresponding panel
      this.classList.add("active")
      const activePanel = document.getElementById(tabId)
      if (activePanel) {
        activePanel.classList.add("active")
      }
    })

    // Add keyboard support (Arrow keys for navigation)
    button.addEventListener("keydown", function (e) {
      const buttons = Array.from(tabButtons)
      const currentIndex = buttons.indexOf(this)
      let nextButton = null

      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault()
        nextButton = buttons[(currentIndex + 1) % buttons.length]
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault()
        nextButton = buttons[(currentIndex - 1 + buttons.length) % buttons.length]
      } else if (e.key === "Home") {
        e.preventDefault()
        nextButton = buttons[0]
      } else if (e.key === "End") {
        e.preventDefault()
        nextButton = buttons[buttons.length - 1]
      }

      if (nextButton) {
        nextButton.focus()
        nextButton.click()
      }
    })
  })
}

/**
 * Utility: Log initialization status
 */
console.log("3D Button System initialized successfully")
console.log("Features: Button groups, Tab switching, Keyboard navigation, Responsive design")
