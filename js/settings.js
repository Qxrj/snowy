(function () {
  var C = window.SnowyCloak;
  var $ = function (id) { return document.getElementById(id); };
  var titleIn = $("cloak-title"), iconIn = $("cloak-icon"), file = $("cloak-file");
  var pvIcon = $("pv-icon"), pvTitle = $("pv-title"), msg = $("msg"), presets = $("presets");
  var uploaded = "";   // data URL of an uploaded icon

  function iconValue() { return uploaded || iconIn.value.trim(); }

  function preview() {
    pvTitle.textContent = titleIn.value.trim() || "Snowy Unblocked";
    pvIcon.src = iconValue() || C.defaultIcon;
  }
  pvIcon.onerror = function () { pvIcon.src = C.defaultIcon; };

  function say(t) { msg.textContent = t; }

  // Preset buttons
  presets.innerHTML = C.presets.map(function (p) {
    return '<button type="button" class="preset" data-id="' + p.id + '">' +
           '<img src="' + p.icon + '" alt="" width="28" height="28"><span>' + p.name + '</span></button>';
  }).join("");
  presets.addEventListener("click", function (e) {
    var b = e.target.closest(".preset"); if (!b) return;
    var p = C.presets.filter(function (x) { return x.id === b.dataset.id; })[0];
    uploaded = ""; titleIn.value = p.title; iconIn.value = p.icon;
    C.save({ title: p.title, icon: p.icon }); C.apply(); preview();
    say("Cloaked as " + p.name + ".");
  });

  // Custom
  [titleIn, iconIn].forEach(function (el) { el.addEventListener("input", function () { uploaded = el === iconIn ? "" : uploaded; preview(); }); });

  file.addEventListener("change", function () {
    var f = file.files[0]; if (!f) return;
    var r = new FileReader();
    r.onload = function () {
      var img = new Image();
      img.onload = function () {
        var cv = document.createElement("canvas"); cv.width = cv.height = 64;
        cv.getContext("2d").drawImage(img, 0, 0, 64, 64);
        uploaded = cv.toDataURL("image/png"); iconIn.value = ""; preview();
        say("Icon loaded. Press Apply to use it.");
      };
      img.onerror = function () { say("That file couldn't be read as an image."); };
      img.src = r.result;
    };
    r.readAsDataURL(f);
  });

  $("apply").addEventListener("click", function () {
    var t = titleIn.value.trim(), i = iconValue();
    if (!t && !i) { say("Enter a tab name or an icon first."); return; }
    var ok = C.save({ title: t, icon: i });
    C.apply(); preview();
    say(ok ? "Applied! Your tab now looks like that." : "Couldn't save (browser storage is blocked).");
  });

  $("reset").addEventListener("click", function () {
    C.reset(); uploaded = ""; titleIn.value = ""; iconIn.value = ""; file.value = "";
    preview(); say("Back to normal.");
  });

  // Load saved values
  var saved = C.get();
  if (saved) { titleIn.value = saved.title || ""; if (saved.icon && saved.icon.indexOf("data:") === 0) uploaded = saved.icon; else iconIn.value = saved.icon || ""; }
  preview();
})();
