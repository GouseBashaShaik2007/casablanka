var app = angular.module('myApp', ['ngRoute']);

app.config(function($routeProvider) {
  $routeProvider
    .when("/", {
      templateUrl: "home.html",
      controller: "HomeController"
    })
    .when("/Hookah", {
      templateUrl: "Hookah.html",
      controller: "HookahController"
    })
    .when("/Beverages", {
      templateUrl: "Beverages.html",
      controller: "BeveragesController"
    })
    .when("/alcholic", {
      templateUrl: "alcholic.html",
      controller: "alcholicController"
    })
    .otherwise({
      redirectTo: "/"
    });
});

app.controller("HomeController", function($scope, $location,$window,$timeout) {
  $scope.isLoading = true;
  $timeout(function() {
    $scope.isLoading = false;
  }, 1500); // 1.5 seconds
  $scope.redirectToForm = function(a) {
    if(a=='Hookah'){ $location.path("/Hookah");}
    else if(a=='Signature Beverages'){$location.path("/Beverages");}
    else {$location.path("/alcholic");}
  };
  $scope.menu = [
    { name: 'Hookah', icon: 'images/arabic.png', time: 'All day' },
    { name: 'Signature Beverages', icon: 'images/juice.png', time: 'All day' },
    { name: 'Non-Alcoholic', icon: 'images/beer.png', time: 'All day' }
  ];
  

  // Show EntryPopup once per browser session (per tab)
if (!$window.sessionStorage.getItem('casablancaWelcomeShown')) {
  $timeout(function () {
    var modalElement = document.getElementById('EntryPopup');
    if (!modalElement) return;

    var modal = new bootstrap.Modal(modalElement, { backdrop: 'static' });
    modal.show();

    // mark as shown for this session
    $window.sessionStorage.setItem('casablancaWelcomeShown', 'true');

    // auto-close after 5s
    $timeout(function () {
      modal.hide();
    }, 5000);

    // progress bar
    var progress = document.getElementById('modalProgress');
    if (progress) {
      var width = 0;
      var interval = setInterval(function () {
        if (width >= 100) {
          clearInterval(interval);
        } else {
          width += 2;
          progress.style.width = width + '%';
        }
      }, 100);
    }
  }, 500);
}


});

app.controller("HookahController", function($scope, $window) {
  
    $scope.classic = [
      { name: 'Double Apple', description: 'Strong apple flavor with a licorice twist.', price: 21.99 },
      { name: 'Grape', description: 'Sweet grape with a pleasant aroma.', price: 21.99 },
      { name: 'Watermelon', description: 'Candied watermelon in smoke form.', price: 21.99 },
      { name: 'Lemon Mint', description: 'Lemon flavor with a hint of mint.', price: 21.99 },
      { name: 'Strawberry', description: 'Sweet strawberry taste.', price: 21.99 },
      //{ name: 'Orange', description: 'Natural citrusy orange flavor.', price: 21.99 },
      { name: 'Grape Mint', description: 'White grape paired with cooling mint.', price: 21.99 },
      //{ name: 'Berry', description: 'Raspberries, blackberries, and tart blueberries.', price: 21.99 },
      { name: 'Peach', description: 'Sun-kissed white peach flavor.', price: 21.99 },
      { name: 'Lemon', description: 'Sweet citrusy lemon with subtle sourness.', price: 21.99 },
      { name: 'Panraas', description: 'A rich blend inspired by Indian paan sweeet', price: 21.99 }
      //,{ name: 'Extra Smoker', description: 'Add one extra smoker.', price: 7.99 }
      
    ];

    $scope.artisanal = [
      { name: 'Cloud', description: 'Bold and sweet with a hint of citrus.', price: 25.99 },
      { name: 'Heavenly Dream', description: 'Sweet and dreamy.', price: 25.99 },
      { name: 'Tropical Storm', description: 'Tropical fruit with mint.', price: 25.49 },
      { name: 'Hawaiian Breeze', description: 'Sweet and lightly tart.', price: 25.99 },
      { name: 'Blue Cloud', description: 'Berries and cream.', price: 25.99 },
      { name: 'Mountain Breeze', description: 'Earthy mint with sweet rose.', price: 25.99 }
      //,{ name: 'Extra Smoker', description: 'Add one extra smoker.', price: 9.99 }
    ];

    $scope.special = [
      { name: 'Blue Mist', description: 'Light blueberry and cotton candy.', price: 23.99 },
      { name: 'Strawberry Margarita', description: 'Fruity and tropical.', price: 23.99 },
      { name: 'Sex on the Beach', description: 'Citrusy splash with coconut.', price: 23.99 },
      { name: 'Double Apple Peach', description: 'Licorice, apple, and peach.', price: 23.99 },
      { name: 'Queen Of Sex', description: 'Robust citrus with refreshing mint.', price: 23.99 }
      //,{ name: 'Extra Smoker', description: 'Add one extra smoker.', price: 8.99 }
    ];

    $scope.goback=function(params) {
      $window.history.back();
    }

});

app.controller("BeveragesController", function($scope, $window) {
  
    $scope.smoothies = [
      { name: 'Mango', price: 7.99 },
      { name: 'Mango Strawberry', price: 8.99 },
      { name: 'Mango Mint', price: 8.99 },
      { name: 'Lemon Mint', price: 9.99 }
    ];

    $scope.milkshakes = [
      { name: 'Chocolate', price: 9.99 },
      { name: 'Vanilla', price: 9.99 },
      { name: 'Strawberry', price: 9.99 },
      { name: 'Banana', price: 9.99 },
      { name: 'Cookies & Cream', price: 9.99 }
    ];

    $scope.tea = [
      { name: 'Flower Tea', price: 6.99 },
      { name: 'Black Tea', price: 6.99 },
      { name: 'Mint Tea', price: 6.99 },
      { name: 'Chamomile Tea', price: 6.99 },
      { name: 'Tea Pot (2 per pot)', price: 9.99 },
      { name: 'Tea Pot (4 per pot)', price: 16.99 }
      
    ];

    $scope.coffee = [
      { name: 'Latte', price: 6.99 },
      { name: 'Cappuccino', price: 6.99 },
      { name: 'Flat White', price: 6.99 },
      { name: 'Turkish', price: 6.99 },
      { name: 'Nescafe', price: 6.99 },
      { name: 'Espresso Shot (Single)', price: 2.00 },
      { name: 'Espresso Shot (Double)', price: 3.99 }
    ];

    $scope.refreshments = [
      { name: 'Pepsi',price:3.99 },
      { name: 'Diet Pepsi',price:3.99 },
      { name: 'Pepsi Zero',price:3.99 },
      { name: 'Coke',price:3.99 },
      { name: 'Diet Coke',price:3.99 },
      { name: 'Sprite',price:3.99 },
      { name: '7up',price:3.99 },
      { name: 'Orange',price:3.99 },
      { name: 'Bottled Water', price: 2.75 },
     // { name: 'Bottled Water' },
      //{ name: 'Seltzer Water' },
     // { name: 'Flavored Seltzer Water' }
    ];

    $scope.goback=function(params) {
      $window.history.back();
    }

});

app.controller("alcholicController", function($scope, $window) {
  
$scope.mocktails = [
  { name: "Creamsicle", description: "Orange Creamsicle ice cream flavored mocktini", price: 10.99 },
  { name: "Hazelnut", description: "Hazelnut flavored mocktini with chocolate drizzle", price: 10.99 },
  { name: "Vanilla Caramel", description: "Sweet vanilla caramel flavored mocktini", price: 10.99 }
];

$scope.zeroAlcoholBeers = [
    { name: "Heineken", description: "0.0% Alcohol - Comes in bottle", price: 4.50 },
    { name: "Budweiser", description: "0.0% Alcohol - Comes in can", price: 4.00 },
    { name: "Corona", description: "0.0% Alcohol - Comes in bottle", price: 4.50 }
 ];

$scope.maltBeverages = [
  { name: "Flavored Malt Beverages", description: "Assorted flavors: Strawberry, Peach, Raspberry, Pomegranate, Apple. Check with server for availability.", price:5.50 }
];

$scope.goback=function(params) {
  $window.history.back();
}


});



