// BORROWING ACTIVITY TRENDS (AUGUST-DECEMBER) - LINE CHART
var borrowTrendOptions = {
  chart: {
    type: 'line',
    height: 320,
    toolbar: { show: false },
    background: 'var(--chart-bg)'
  },
  series: [{
    name: 'Borrowings',
    data: [1, 2, 3, 1, 8] 
  }],
  xaxis: {
    categories: ['Aug', 'Sept', 'Oct', 'Nov', 'Dec'],
    labels: 
    { 
      style: 
      { 
        colors: 'var(--chart-text)' 
      } 
    }
  },
  yaxis: 
  {
    labels: 
  { 
    style: 
    { 
      colors: 'var(--chart-text)'
    } 
  }
},
  tooltip: 
{
  theme: 'dark'
},
  stroke: {
    curve: 'smooth',
    width: 3,
    colors: ['#ff69b4'] 
  },
  markers: {
    size: 5,
    colors: ['#ff69b4'],
    strokeColors: '#fff'
  },
  colors: ['#ff69b4'] // fallback
};

var borrowTrendChart = new ApexCharts(
  document.querySelector("#borrowTrendChart"),
  borrowTrendOptions
);
borrowTrendChart.render();

// BOOKS DISTRIBUTION BY CATEGORY AND LANGUAGE - STACKED BAR CHART
var optionsCategoryLanguage = {
  series: [
    {
      name: 'English',
      data: [5, 4, 1, 1]
    },
    {
      name: 'Malay',
      data: [5, 1, 4, 4]
    }
  ],
  chart: {
    type: 'bar',
    stacked: true,
    height: 320,
    toolbar: { show: false },
    background: 'var(--chart-bg)'
  },
  plotOptions: {
    bar: {
      borderRadius: 6,
      horizontal: false
    }
  },
  xaxis: {
    categories: ['Fiction', 'Non-Fiction', 'Academic', 'Children'],
    labels: {
      style: {
        colors: 'var(--chart-text)'
      }
    }
  },
  yaxis: {
    labels: {
      style: {
        colors: 'var(--chart-text)'
      }
    }
  },
  colors: ['#ff69b4', '#ffaabeff'],
  legend: {
    position: 'bottom',
    labels: {
    colors: 'var(--chart-text)' 
    }
  },
  tooltip: 
  {
    theme: 'dark'
  }
};

new ApexCharts(
  document.querySelector("#categoryLanguageChart"),
  optionsCategoryLanguage
).render();
