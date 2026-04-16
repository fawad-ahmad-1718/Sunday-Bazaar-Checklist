/* ============================================================
   SHOPPING BAG — script.js
   Concepts demonstrated:
     • jQuery DOM manipulation  (.val, .append, .remove)
     • jQuery Traversing        ($(this).parent())
     • Event delegation         (for dynamically added elements)
     • Bootstrap 5 List Groups  (list-group-item class)
   ============================================================ */
 
$(document).ready(function () {
 
  /* ── Helpers ─────────────────────────────────────── */
 
  // Count only real items (not the empty-state placeholder)
  function getCount() {
    return $('#shoppingList .list-group-item').length;
  }
 
  // Keep the item counter badge up to date
  function updateCount() {
    const n = getCount();
    $('#itemCount').text(n === 1 ? '1 item' : n + ' items');
  }
 
  // Show / hide the empty-state message
  function syncEmptyState() {
    if (getCount() === 0) {
      $('#emptyState').show();
    } else {
      $('#emptyState').hide();
    }
  }
 
  /* ── Add Item ─────────────────────────────────────── */
 
  function addItem() {
    // 1. Grab the value from the input box
    const itemText = $('#itemInput').val().trim();
 
    // 2. Validate — show error and bail out if empty
    if (itemText === '') {
      $('#errorMsg').addClass('visible');
      $('#itemInput').focus();
 
      // Auto-hide the error after 2 s
      setTimeout(function () {
        $('#errorMsg').removeClass('visible');
      }, 2000);
      return;
    }
 
    // 3. Hide any lingering error
    $('#errorMsg').removeClass('visible');
 
    // 4. Build a Bootstrap list-group-item with a Delete button
    //    $(this) inside the delete handler will point to that exact button,
    //    and .parent() will climb up to its <li> — the row to remove.
    const $newItem = $(
      '<li class="list-group-item">' +
        '<span class="item-text">' +
          '<span class="item-bullet"></span>' +
          '<span class="item-label">' + $('<span>').text(itemText).html() + '</span>' +
        '</span>' +
        '<button class="delete-btn">Delete</button>' +
      '</li>'
    );
 
    // 5. Append the new <li> to the <ul>
    $('#shoppingList').append($newItem);
 
    // 6. Clear the input and return focus so the user can keep typing
    $('#itemInput').val('').focus();
 
    // 7. Update badge and empty-state
    syncEmptyState();
    updateCount();
  }
 
  /* ── "Add to Bag" button click ────────────────────── */
  $('#addBtn').on('click', function () {
    addItem();
  });
 
  /* ── Press Enter inside the input ────────────────── */
  $('#itemInput').on('keydown', function (e) {
    if (e.key === 'Enter') {
      addItem();
    }
  });
 
  /* ── Delete button click (Event Delegation) ───────
     Because Delete buttons are added dynamically, we attach
     the listener to the static parent #shoppingList and
     filter for clicks that originate from .delete-btn.
  ──────────────────────────────────────────────────── */
  $('#shoppingList').on('click', '.delete-btn', function () {
 
    // $(this)  → the exact Delete button that was clicked
    // .parent() → its immediate parent, which is the <li> row
    const $row = $(this).parent();
 
    // Play the slide-out animation, THEN remove from the DOM
    $row.addClass('removing');
 
    $row.on('animationend webkitAnimationEnd', function () {
      $(this).remove();       // jQuery Traversing: remove the row
 
      syncEmptyState();       // show placeholder if list is now empty
      updateCount();          // refresh badge
    });
  });
 
  /* ── Initial state ────────────────────────────────── */
  syncEmptyState();
  updateCount();
 
});