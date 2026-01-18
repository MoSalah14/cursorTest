// AngularJS Application Module
angular.module('shimaaApp', ['ngAnimate'])
    .controller('LovePageController', ['$scope', '$interval', '$timeout', function($scope, $interval, $timeout) {
        // Page data
        $scope.lovedOne = {
            name: 'Shimaa',
            title: 'For My Love',
            subtitle: 'A Special Message'
        };

        // Message content
        $scope.messages = [
            "You light up my world in ways I never imagined possible. Every moment with you feels like a beautiful dream, and I'm grateful to have you in my life.",
            "Your smile is like sunshine on a cloudy day, your laughter is music to my ears, and your presence makes everything better. You are truly special, and I want you to know how much you mean to me.",
            "This page is a small token of my affection, created with love just for you. May it bring a smile to your face and remind you of how cherished you are."
        ];

        $scope.signature = "With Love ❤️";
        $scope.closingMessage = "Forever yours, with all my love 💕";

        // Floating elements data
        $scope.floatingElements = [
            { type: 'heart', emoji: '❤️', left: '10%', top: '20%', delay: 0 },
            { type: 'heart', emoji: '💖', left: '85%', top: '30%', delay: 1 },
            { type: 'star', emoji: '⭐', left: '20%', top: '60%', delay: 2 },
            { type: 'star', emoji: '✨', left: '75%', top: '70%', delay: 3 },
            { type: 'bubble', emoji: '', left: '15%', top: '80%', delay: 0.5 },
            { type: 'bubble', emoji: '', left: '60%', top: '15%', delay: 1.5 },
            { type: 'bubble', emoji: '', left: '90%', top: '50%', delay: 2.5 },
            { type: 'heart', emoji: '💕', left: '50%', top: '10%', delay: 4 },
            { type: 'star', emoji: '🌟', left: '5%', top: '40%', delay: 5 }
        ];

        // Dynamic floating elements
        $scope.dynamicElements = [];
        const elementTypes = ['❤️', '💖', '💕', '⭐', '✨', '🌟'];

        // Function to create new floating element
        $scope.createFloatingElement = function() {
            const randomElement = elementTypes[Math.floor(Math.random() * elementTypes.length)];
            const newElement = {
                emoji: randomElement,
                type: (randomElement.includes('❤') || randomElement.includes('💖') || randomElement.includes('💕')) ? 'heart' : 'star',
                left: Math.random() * 100 + '%',
                top: Math.random() * 100 + '%',
                delay: Math.random() * 5,
                duration: Math.random() * 4 + 4,
                id: Date.now() + Math.random()
            };
            
            $scope.dynamicElements.push(newElement);
            
            // Remove element after animation
            $timeout(function() {
                const index = $scope.dynamicElements.findIndex(e => e.id === newElement.id);
                if (index > -1) {
                    $scope.dynamicElements.splice(index, 1);
                }
            }, 10000);
        };

        // Create floating elements periodically
        $interval(function() {
            $scope.createFloatingElement();
        }, 2000);

        // Animation states
        $scope.animationsLoaded = false;
        $timeout(function() {
            $scope.animationsLoaded = true;
        }, 100);
    }])
    .directive('floatingElement', function() {
        return {
            restrict: 'E',
            scope: {
                element: '='
            },
            template: '<div class="floating-element {{element.type}}" ng-style="{\'left\': element.left, \'top\': element.top, \'animation-delay\': element.delay + \'s\', \'animation-duration\': element.duration + \'s\'}">{{element.emoji}}</div>'
        };
    })
    .directive('messageCard', function() {
        return {
            restrict: 'E',
            template: '<div class="corner-decoration top-left">💝</div>' +
                      '<div class="corner-decoration top-right">💝</div>' +
                      '<div class="corner-decoration bottom-left">💝</div>' +
                      '<div class="corner-decoration bottom-right">💝</div>' +
                      '<div class="message-content">' +
                      '<h2 class="name-highlight">{{lovedOne.name}}</h2>' +
                      '<p ng-repeat="message in messages track by $index">{{message}}</p>' +
                      '<p class="closing-message">{{closingMessage}}</p>' +
                      '</div>' +
                      '<div class="signature">{{signature}}</div>',
            scope: {
                lovedOne: '=',
                messages: '=',
                signature: '=',
                closingMessage: '='
            }
        };
    });
