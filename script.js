const QUARTER_COLORS = [
  '#a8d93a', '#5b8c2a', '#38bdf8', '#ff7a59',
  '#f4c542', '#a78bfa', '#2ed3b7', '#fb7185'
];

const exactNumber = new Intl.NumberFormat('id-ID');
const compactNumber = new Intl.NumberFormat('id-ID', {
  notation: 'compact',
  maximumFractionDigits: 1
});
const percentNumber = new Intl.NumberFormat('id-ID', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});
const decimalNumber = new Intl.NumberFormat('id-ID', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});
const dateFormat = new Intl.DateTimeFormat('id-ID', {
  dateStyle: 'medium',
  timeZone: 'Asia/Jakarta'
});

if (typeof Chart !== 'undefined') {
  Chart.defaults.font.family = 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  Chart.defaults.font.size = 12;
  Chart.defaults.font.weight = 500;
  Chart.defaults.color = '#5c6658';
}

const elements = {
  dashboard: document.querySelector('#dashboard'),
  statusBanner: document.querySelector('#statusBanner'),
  totalAppearances: document.querySelector('#totalAppearances'),
  uniqueVideos: document.querySelector('#uniqueVideos'),
  heroTitle: document.querySelector('#heroTitle'),
  heroMeta: document.querySelector('#heroMeta'),
  heroViews: document.querySelector('#heroViews'),
  heroLikes: document.querySelector('#heroLikes'),
  heroPublished: document.querySelector('#heroPublished'),
  heroWatchLink: document.querySelector('#heroWatchLink'),
  topTenCarousel: document.querySelector('#topTenCarousel'),
  barInsight: document.querySelector('#barInsight'),
  lineInsight: document.querySelector('#lineInsight'),
  pieInsight: document.querySelector('#pieInsight')
};

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function formatExact(value) {
  return exactNumber.format(value || 0);
}

function formatCompact(value) {
  return compactNumber.format(value || 0);
}

function safeHttpsUrl(value) {
  const url = String(value || '');
  return url.startsWith('https://') ? url : '';
}

function truncate(value, maxLength) {
  const text = String(value || '');
  return text.length > maxLength ? `${text.slice(0, maxLength - 1)}…` : text;
}

function tooltipStyle() {
  return {
    backgroundColor: '#20241f',
    borderColor: '#41661d',
    borderWidth: 1,
    titleColor: '#ffffff',
    bodyColor: '#eef7dc',
    footerColor: '#c9d6b4',
    padding: 13,
    displayColors: false
  };
}

function renderSummary(data) {
  const hero = data.topLatest[0];
  elements.totalAppearances.textContent = formatExact(data.meta.rows);
  elements.uniqueVideos.textContent = formatExact(data.meta.uniqueVideos);
  elements.heroTitle.textContent = hero.title;
  elements.heroMeta.textContent = hero.channel;
  elements.heroViews.textContent = formatCompact(hero.views);
  elements.heroLikes.textContent = hero.likes == null ? '-' : formatCompact(hero.likes);
  elements.heroPublished.textContent = dateFormat.format(new Date(hero.publishedAt));
  elements.heroWatchLink.href = safeHttpsUrl(hero.url) || '#';
  elements.heroWatchLink.classList.remove('is-disabled');
  elements.heroWatchLink.removeAttribute('aria-disabled');
}

function renderTopTen(videos) {
  if (typeof React === 'undefined' || typeof ReactDOM === 'undefined') {
    elements.topTenCarousel.innerHTML =
      '<p class="carousel-fallback">Carousel tidak dapat dimuat. Periksa koneksi internet, lalu muat ulang halaman.</p>';
    return;
  }

  const { createElement: h, useEffect, useRef, useState } = React;

  function PrismCarousel() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const dragStartX = useRef(null);
    const wheelLocked = useRef(false);
    const total = videos.length;

    const goTo = (index) => setActiveIndex(((index % total) + total) % total);
    const goNext = () => goTo(activeIndex + 1);
    const goPrevious = () => goTo(activeIndex - 1);

    useEffect(() => {
      if (isPaused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return undefined;
      }
      const timer = window.setInterval(() => {
        setActiveIndex((current) => (current + 1) % total);
      }, 4500);
      return () => window.clearInterval(timer);
    }, [isPaused, total]);

    const circularOffset = (index) => {
      let offset = index - activeIndex;
      if (offset > total / 2) offset -= total;
      if (offset < -total / 2) offset += total;
      return offset;
    };

    const handlePointerDown = (event) => {
      dragStartX.current = event.clientX;
      setIsPaused(true);
    };

    const handlePointerUp = (event) => {
      if (dragStartX.current === null) return;
      const distance = event.clientX - dragStartX.current;
      if (Math.abs(distance) > 45) {
        if (distance < 0) goNext();
        else goPrevious();
      }
      dragStartX.current = null;
      setIsPaused(false);
    };

    const handleWheel = (event) => {
      if (wheelLocked.current || Math.abs(event.deltaX) < 18) return;
      wheelLocked.current = true;
      if (event.deltaX > 0) goNext();
      else goPrevious();
      window.setTimeout(() => { wheelLocked.current = false; }, 650);
    };

    const handleKeyDown = (event) => {
      if (event.key === 'ArrowRight') goNext();
      if (event.key === 'ArrowLeft') goPrevious();
    };

    return h(
      'div',
      {
        className: 'prism-carousel',
        role: 'region',
        'aria-roledescription': 'carousel',
        'aria-label': 'Sepuluh lagu trending teratas',
        tabIndex: 0,
        onMouseEnter: () => setIsPaused(true),
        onMouseLeave: () => setIsPaused(false),
        onFocus: () => setIsPaused(true),
        onBlur: () => setIsPaused(false),
        onPointerDown: handlePointerDown,
        onPointerUp: handlePointerUp,
        onPointerCancel: () => { dragStartX.current = null; setIsPaused(false); },
        onWheel: handleWheel,
        onKeyDown: handleKeyDown
      },
      h(
        'div',
        { className: 'prism-stage' },
        videos.map((video, index) => {
          const offset = circularOffset(index);
          const distance = Math.abs(offset);
          const isActive = offset === 0;
          const style = {
            transform: `translate(-50%, -50%) translateX(${offset * 58}%) scale(${isActive ? 1 : Math.max(0.62, 0.82 - distance * 0.08)}) rotateY(${offset * -14}deg)`,
            opacity: distance > 2 ? 0 : 1 - distance * 0.24,
            zIndex: 20 - distance,
            pointerEvents: distance > 2 ? 'none' : 'auto',
            filter: isActive ? 'saturate(1.12)' : `saturate(${Math.max(0.35, 0.78 - distance * 0.16)}) brightness(${1 - distance * 0.12})`
          };

          return h(
            'article',
            {
              key: video.id,
              className: `prism-card${isActive ? ' is-active' : ''}`,
              style,
              'aria-hidden': !isActive,
              onClick: () => { if (!isActive) goTo(index); }
            },
            h('img', {
              className: 'prism-thumb',
              src: `https://i.ytimg.com/vi/${encodeURIComponent(video.id)}/maxresdefault.jpg`,
              alt: `Thumbnail ${video.title}`,
              loading: 'lazy',
              draggable: false,
              onError: (event) => {
                const image = event.currentTarget;
                const step = Number(image.dataset.fallbackStep || 0);
                const sizes = ['sddefault.jpg', 'hqdefault.jpg', 'mqdefault.jpg', 'default.jpg'];
                if (step < sizes.length) {
                  image.dataset.fallbackStep = String(step + 1);
                  image.src = `https://i.ytimg.com/vi/${encodeURIComponent(video.id)}/${sizes[step]}`;
                }
              }
            }),
            h('span', { className: 'rank-badge' }, `#${video.rank}`),
            h(
              'div',
              { className: 'prism-caption' },
              h('strong', null, video.title),
              h('span', null, `${video.channel} · ${dateFormat.format(new Date(video.publishedAt))}`),
              h(
                'div',
                { className: 'prism-footer' },
                h('span', null, `${formatCompact(video.views)} views kumulatif`),
                isActive
                  ? h(
                    'a',
                    {
                      className: 'explore-button',
                      href: safeHttpsUrl(video.url) || '#',
                      target: '_blank',
                      rel: 'noopener noreferrer',
                      'aria-label': `Tonton peringkat ${video.rank}: ${video.title} di YouTube`,
                      onClick: (event) => event.stopPropagation()
                    },
                    'Tonton ↗'
                  )
                  : null
              )
            )
          );
        })
      ),
      h(
        'div',
        { className: 'prism-controls' },
        h('button', {
          type: 'button',
          className: 'prism-arrow',
          'aria-label': 'Lagu sebelumnya',
          onClick: goPrevious
        }, '←'),
        h(
          'div',
          { className: 'prism-dots', 'aria-label': 'Pilih lagu' },
          videos.map((video, index) =>
            h('button', {
              key: video.id,
              type: 'button',
              className: `prism-dot${index === activeIndex ? ' is-active' : ''}`,
              'aria-label': `Tampilkan peringkat ${video.rank}`,
              'aria-current': index === activeIndex ? 'true' : undefined,
              onClick: () => goTo(index)
            })
          )
        ),
        h('button', {
          type: 'button',
          className: 'prism-arrow',
          'aria-label': 'Lagu berikutnya',
          onClick: goNext
        }, '→')
      ),
      h('p', { className: 'prism-status', 'aria-live': 'polite' },
        `Peringkat ${videos[activeIndex].rank} dari ${total}: ${videos[activeIndex].title}`)
    );
  }

  ReactDOM.createRoot(elements.topTenCarousel).render(h(PrismCarousel));
}


const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function chartAnimation(type) {
  if (prefersReducedMotion) return false;

  if (type === 'bar') {
    return {
      duration: 1500,
      easing: 'easeOutQuart',
      delay: (context) => context.type === 'data' && context.mode === 'default'
        ? context.dataIndex * 90
        : 0
    };
  }

  if (type === 'line') {
    return {
      x: {
        type: 'number',
        easing: 'linear',
        duration: 1800,
        from: NaN,
        delay: (context) => context.type === 'data' && context.mode === 'default'
          ? context.dataIndex * 65
          : 0
      },
      y: {
        type: 'number',
        easing: 'easeOutQuart',
        duration: 700,
        from: (context) => context.chart.scales.y.getPixelForValue(0),
        delay: (context) => context.type === 'data' && context.mode === 'default'
          ? context.dataIndex * 65
          : 0
      }
    };
  }

  return {
    animateRotate: true,
    animateScale: true,
    duration: 1600,
    easing: 'easeOutQuart',
    delay: (context) => context.type === 'data' && context.mode === 'default'
      ? context.dataIndex * 80
      : 0
  };
}

function renderChartWhenVisible(selector, renderChart) {
  const canvas = document.querySelector(selector);
  if (!canvas || prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
    renderChart();
    return;
  }

  let hasRendered = false;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !hasRendered) {
        hasRendered = true;
        observer.unobserve(entry.target);
        renderChart();
      }
    });
  }, {
    threshold: 0.35,
    rootMargin: '0px 0px -8% 0px'
  });

  observer.observe(canvas);
}

function renderBarChart(videos) {
  new Chart(document.querySelector('#barChart'), {
    type: 'bar',
    data: {
      labels: videos.map((video) => `#${video.rank} ${truncate(video.title, window.innerWidth <= 560 ? 22 : 46)}`),
      datasets: [{
        label: 'Views kumulatif tertinggi',
        data: videos.map((video) => video.views),
        backgroundColor: videos.map((_, index) => ['#a8d93a', '#5b8c2a', '#38bdf8', '#ff7a59', '#f4c542', '#fb7185', '#a78bfa', '#2ed3b7', '#f59e0b', '#7fb069'][index]),
        borderColor: videos.map((_, index) => ['#7fb069', '#41661d', '#0284c7', '#ea580c', '#d97706', '#e11d48', '#7c3aed', '#0d9488', '#b45309', '#5b8c2a'][index]),
        borderWidth: 1,
        borderRadius: 9,
        barThickness: 24
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      animation: chartAnimation('bar'),
      plugins: {
        legend: { display: false },
        tooltip: {
          ...tooltipStyle(),
          callbacks: {
            title: (items) => {
              const video = videos[items[0].dataIndex];
              return `#${video.rank} · ${video.title}`;
            },
            label: (item) => {
              const video = videos[item.dataIndex];
              return [
                `Channel: ${video.channel}`,
                `Views: ${formatExact(video.views)}`,
                `Hari tercatat trending: ${formatExact(video.trendingDays)} hari`,
                `Tanggal views tercatat: ${dateFormat.format(new Date(`${video.trendingDate}T00:00:00+07:00`))}`
              ];
            }
          }
        }
      },
      scales: {
        x: {
          title: { display: true, text: 'Views kumulatif' },
          ticks: { callback: (value) => formatCompact(value) },
          grid: { color: 'rgba(91, 140, 42, 0.14)' }
        },
        y: { ticks: { padding: 8, font: { size: window.innerWidth <= 560 ? 10 : 11 } }, grid: { display: false } }
      }
    }
  });

  const first = videos[0];
  const second = videos[1];
  elements.barInsight.textContent =
    `${first.title} mencatat views tertinggi, ${formatCompact(first.views)} views, ` +
    `atau ${decimalNumber.format(first.views / second.views)} kali views peringkat kedua.`;
}

function renderLineChart(monthly) {
  new Chart(document.querySelector('#lineChart'), {
    type: 'line',
    data: {
      labels: monthly.map((item) => item.label),
      datasets: [{
        label: 'Kemunculan per hari tercatat',
        data: monthly.map((item) => item.appearancesPerDay),
        borderColor: '#5b8c2a',
        backgroundColor: 'rgba(168, 217, 58, 0.28)',
        pointBackgroundColor: '#ffffff',
        pointBorderColor: '#a8d93a',
        pointBorderWidth: 2,
        pointRadius: 3.5,
        pointHoverRadius: 6,
        borderWidth: 3,
        tension: 0.32,
        fill: true
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: chartAnimation('line'),
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: {
          ...tooltipStyle(),
          callbacks: {
            title: (items) => monthly[items[0].dataIndex].label,
            label: (item) => {
              const month = monthly[item.dataIndex];
              return [
                `Kemunculan per hari tercatat: ${decimalNumber.format(month.appearancesPerDay)}`,
                `Total kemunculan: ${formatExact(month.appearances)}`,
                `Video unik: ${formatExact(month.uniqueVideos)}`,
                `Hari tercatat: ${formatExact(month.recordedDays)} hari`
              ];
            }
          }
        }
      },
      scales: {
        x: {
          title: { display: true, text: 'Bulan pengamatan' },
          ticks: { maxRotation: 45, minRotation: 45, autoSkip: true, maxTicksLimit: window.innerWidth <= 560 ? 8 : 12 },
          grid: { display: false }
        },
        y: {
          title: { display: true, text: 'Kemunculan per hari tercatat' },
          beginAtZero: true,
          grid: { color: 'rgba(91, 140, 42, 0.14)' }
        }
      }
    }
  });

  const highest = monthly.reduce((best, item) =>
    item.appearancesPerDay > best.appearancesPerDay ? item : best
  );
  const lowest = monthly.reduce((best, item) =>
    item.appearancesPerDay < best.appearancesPerDay ? item : best
  );
  elements.lineInsight.textContent =
    `Rata-rata harian tertinggi terjadi pada ${highest.label} sebesar ` +
    `${decimalNumber.format(highest.appearancesPerDay)} kemunculan, sedangkan ` +
    `yang terendah terjadi pada ${lowest.label} sebesar ` +
    `${decimalNumber.format(lowest.appearancesPerDay)} kemunculan.`;
}

function renderPieChart(quarters) {
  new Chart(document.querySelector('#pieChart'), {
    type: 'pie',
    data: {
      labels: quarters.map((item) => `${item.label} · ${percentNumber.format(item.share)}%`),
      datasets: [{
        label: 'Kemunculan trending',
        data: quarters.map((item) => item.appearances),
        backgroundColor: QUARTER_COLORS,
        borderColor: '#ffffff',
        borderWidth: 2,
        hoverOffset: 12
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: chartAnimation('pie'),
      plugins: {
        legend: {
          position: 'bottom',
          labels: { boxWidth: 12, boxHeight: 12, padding: window.innerWidth <= 560 ? 8 : 12, usePointStyle: true, font: { size: window.innerWidth <= 560 ? 11 : 12 } }
        },
        tooltip: {
          ...tooltipStyle(),
          callbacks: {
            title: (items) => quarters[items[0].dataIndex].label,
            label: (item) => {
              const quarter = quarters[item.dataIndex];
              return [
                `Kemunculan: ${formatExact(quarter.appearances)} (${percentNumber.format(quarter.share)}%)`,
                `Video unik: ${formatExact(quarter.uniqueVideos)}`,
                `Hari tercatat: ${formatExact(quarter.recordedDays)} hari`
              ];
            }
          }
        }
      }
    }
  });

  const largest = quarters.reduce((best, item) =>
    item.appearances > best.appearances ? item : best
  );
  const smallest = quarters.reduce((best, item) =>
    item.appearances < best.appearances ? item : best
  );
  elements.pieInsight.textContent =
    `Irisan terbesar adalah ${largest.label} sebesar ${percentNumber.format(largest.share)}%, ` +
    `sedangkan irisan terkecil adalah ${smallest.label} sebesar ${percentNumber.format(smallest.share)}%.`;
}

async function loadDashboard() {
  if (typeof Chart === 'undefined') {
    const error = new Error('Grafik tidak dapat dimuat karena pustaka Chart.js gagal diambil dari CDN. Periksa koneksi internet, lalu muat ulang halaman.');
    error.code = 'CHART_JS_CDN_FAILED';
    throw error;
  }

  const response = await fetch('data/dashboard-data.json');
  if (!response.ok) {
    throw new Error(`Data dashboard gagal dimuat (${response.status}).`);
  }

  const data = await response.json();
  renderSummary(data);
  renderTopTen(data.topLatest);
  renderChartWhenVisible('#barChart', () => renderBarChart(data.topPeriod));
  renderChartWhenVisible('#lineChart', () => renderLineChart(data.monthly));
  renderChartWhenVisible('#pieChart', () => renderPieChart(data.quarters));
  elements.dashboard.setAttribute('aria-busy', 'false');
}

loadDashboard().catch((error) => {
  elements.dashboard.setAttribute('aria-busy', 'false');
  elements.statusBanner.textContent = error.code === 'CHART_JS_CDN_FAILED'
    ? error.message
    : 'Data dashboard tidak dapat dimuat. Jalankan proyek melalui server lokal atau URL Vercel, lalu muat ulang halaman.';
  elements.statusBanner.hidden = false;
  console.error(error);
});
