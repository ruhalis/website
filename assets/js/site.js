/* baikurazov.com — "Painted sky"
   One screen and a list of seven. Each clip waits as a still with a ring over it;
   pressing the ring lifts the still and the footage comes up. The list picks which
   project is on the screen, and when a clip ends the next one starts. Without this
   script the seven projects follow each other, each a plain <video controls>. */
(function () {
  'use strict';

  var RING = '<svg viewBox="0 0 60 60" aria-hidden="true" focusable="false">' +
    '<circle cx="30" cy="30" r="27"/><path d="M26 23.5l9 6.5-9 6.5z"/></svg>';
  var feeds = [];

  function clock(seconds) {
    var s = Math.max(0, Math.floor(seconds));
    return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  }

  function Feed(work) {
    var self = this;
    this.work = work;
    this.video = work.querySelector('video');
    this.time = work.querySelector('[data-time]');
    this.total = this.time.textContent;
    this.name = work.closest('.work').querySelector('.work__title').textContent;
    this.button = document.createElement('button');
    this.button.type = 'button';
    this.button.className = 'play';
    this.button.innerHTML = RING;
    this.button.setAttribute('aria-label', 'Play ' + this.name + ', ' + this.total);
    work.querySelector('.plate__screen').appendChild(this.button);
    this.resetting = false;
    this.onended = null;                     /* set by the viewer: what follows this clip */
    /* the two short loops play twice, then give way to the next clip like the others */
    this.turns = this.video.loop ? 2 : 1;
    this.video.loop = false;
    this.left = this.turns;
    this.idle();

    this.button.addEventListener('click', function () { self.start(); });
    this.video.addEventListener('play', function () {
      feeds.forEach(function (other) { if (other !== self) other.reset(); });
    });
    this.video.addEventListener('playing', function () { self.set('live'); });
    this.video.addEventListener('pause', function () {
      if (!self.resetting && !self.video.ended && self.work.dataset.state === 'live') self.set('paused');
    });
    this.video.addEventListener('timeupdate', function () {
      var state = self.work.dataset.state;
      if (state === 'live' || state === 'paused') {
        self.time.textContent = clock(self.video.currentTime) + ' / ' + self.total;
      }
    });
    this.video.addEventListener('ended', function () {
      if (--self.left > 0) { self.video.play(); return; }
      self.reset();
      if (self.onended) self.onended();
    });
    this.video.addEventListener('error', function () { self.fail(); }, true);
  }

  Feed.prototype.set = function (state) { this.work.dataset.state = state; };

  Feed.prototype.idle = function () {
    this.set('idle');
    this.video.controls = false;
    this.video.tabIndex = -1;
    this.button.hidden = false;
    this.left = this.turns;
    this.time.textContent = this.total;
  };

  Feed.prototype.start = function () {
    var self = this;
    this.set('loading');
    this.time.textContent = 'Loading';
    this.button.hidden = true;
    this.video.controls = true;
    this.video.tabIndex = 0;
    this.video.focus({ preventScroll: true });
    var started = this.video.play();
    if (started && started.catch) {
      started.catch(function (error) {
        if (error && error.name === 'AbortError') return;
        /* the browser wants a tap for this one (a clip with sound started by the script): wait with the ring */
        if (error && error.name === 'NotAllowedError') { self.idle(); return; }
        self.fail();
      });
    }
  };

  /* back to the dark still */
  Feed.prototype.reset = function () {
    if (this.work.dataset.state === 'idle') return;
    var hadFocus = document.activeElement === this.video;
    this.resetting = true;
    this.video.pause();
    this.video.load();
    this.resetting = false;
    this.idle();
    if (hadFocus) this.button.focus({ preventScroll: true });
  };

  Feed.prototype.fail = function () {
    if (this.resetting) return;
    this.idle();
    this.time.textContent = 'Could not load';
  };

  document.querySelectorAll('[data-feed]').forEach(function (work) {
    feeds.push(new Feed(work));
  });

  /* ---------- the viewer: the list picks which project is on the screen ---------- */
  var picks = [].slice.call(document.querySelectorAll('[data-pick]'));
  var panels = [].slice.call(document.querySelectorAll('.panel'));
  var stage = document.querySelector('.stage');

  function feedOf(panel) {
    return feeds.filter(function (f) { return panel.contains(f.work); })[0];
  }

  function show(id, focus) {
    var found = panels.some(function (p) { return p.id === id; });
    if (!found) return false;
    panels.forEach(function (p) {
      var on = p.id === id;
      if (!on) { var f = feedOf(p); if (f) f.reset(); }
      p.classList.toggle('is-on', on);
    });
    picks.forEach(function (a) {
      if (a.dataset.pick === id) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
    if (focus) {
      var play = document.querySelector('#' + id + ' .play');
      if (play && !play.hidden) play.focus({ preventScroll: true });
    }
    return true;
  }

  /* on a phone the list is under the screen: bring the screen back into view */
  function toStage() {
    var box = stage.getBoundingClientRect();
    if (box.top < 56 || box.top > window.innerHeight * 0.5) {
      window.scrollTo({ top: window.scrollY + box.top - 64, behavior: 'smooth' });
    }
  }

  if (picks.length && panels.length) {
    picks.forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        show(a.dataset.pick, e.detail === 0);          /* keyboard: move focus to the play ring */
        history.replaceState(null, '', '#' + a.dataset.pick);
        toStage();
      });
    });

    /* when a clip ends, the next project takes the screen and starts; the last one just stops */
    panels.forEach(function (panel, i) {
      var feed = feedOf(panel), next = panels[i + 1];
      if (!feed || !next) return;
      feed.onended = function () {
        if (!panel.classList.contains('is-on')) return;
        show(next.id);
        history.replaceState(null, '', '#' + next.id);
        var f = feedOf(next);
        if (f) f.start();
      };
    });

    /* links from the footer, or a shared address like …/#go2 */
    window.addEventListener('hashchange', function () {
      var id = location.hash.slice(1);
      if (id && show(id)) document.getElementById('projects').scrollIntoView();
    });
    if (!show(location.hash.slice(1))) show(panels[0].id);
  }

  /* the top line is clear over the painting and gets a backing once the hero has gone by */
  var top = document.querySelector('.top'), hero = document.querySelector('.hero');
  if (top && hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      top.classList.toggle('is-stuck', !entries[0].isIntersecting);
    }, { rootMargin: '-64px 0px 0px 0px' }).observe(hero);
  }
})();
