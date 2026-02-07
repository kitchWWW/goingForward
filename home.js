function scale(input){
	if(input < 0){
		input = - input
	}
	if(input > 180){
		input = input - 180
	}
	if(input > 90){
		input = 90 - (input - 90)
	}
	return input/90
}

var app = angular.module('myApp', []);
app.controller('myCtrl', function($scope) {
  $scope.firstName= "John";
  $scope.lastName= "Doe";
  $scope.alpha = 0;
  $scope.beta = 0;
  $scope.gamma = 0;
  $scope.alphaDisplay = 0;
  $scope.betaDisplay = 0;
  $scope.gammaDisplay = 0;
  $scope.bgcolor = '#4CAF50';

  $scope.buttonMessage = "play it!"
  $scope.playing = false

	$scope.updateXY = function(event){
	console.log("update");
	console.log(event.alpha);
	  var alpha    = event.alpha;
	  var beta     = event.beta;
	  var gamma    = event.gamma;
	  $scope.$apply(function(){
		  $scope.alpha = scale(alpha).toFixed(2);
		  $scope.beta = scale(beta).toFixed(2);
		  $scope.gamma = scale(gamma).toFixed(2);
		  $scope.myAudioDelay.feedback = (scale(alpha) / 1.3334) + .25;
		  $scope.myAudioDelay.time = scale(beta);
		  $scope.myAudioDelay.mix = scale(gamma);
		  console.log($scope.myAudioDelay.time);

		  $scope.alphaDisplay = (scale(alpha)*90).toFixed(0);
		  $scope.betaDisplay = (scale(beta)*90).toFixed(0);
		  $scope.gammaDisplay = (scale(gamma)*90).toFixed(0);
	  })
  	}

	$scope.onClickMe = function() {
		if(!$scope.playing){
			$scope.buttonMessage = "fade out...";
			console.log("wow hi");
		    // feature detect
		    if (typeof DeviceMotionEvent.requestPermission === 'function') {
		      DeviceMotionEvent.requestPermission()
		        .then(permissionState => {
		          if (permissionState === 'granted') {
		            // window.addEventListener('devicemotion', $scope.updateXY, true);
		  			window.addEventListener("deviceorientation", $scope.updateXY, true);
		          }
		        })
		        .catch(console.error);
		    } else {
	  			window.addEventListener("deviceorientation", $scope.updateXY, true);

		    }
			// now do the audio bit
		   $scope.sound = new Pizzicato.Sound({
			    source: 'file',
			    options: { path: 'goingForward.wav', loop:true}
			}, function() {
				$scope.sound.play()
			    console.log('sound file loaded!');
			});

		   $scope.myAudioDelay = new Pizzicato.Effects.Delay({
			    feedback: 0.8,
			    time: 0.22,
			    mix: 0.75
			});
			$scope.sound.addEffect($scope.myAudioDelay);
			$scope.playing = true;
      		$scope.bgcolor = '#7D8491';

		}else{
			$scope.sound.stop();
			$scope.buttonMessage = "play it!";
			$scope.playing = false;
			$scope.bgcolor = '#4CAF50';

		}

  }

});



window.onclick = function(){
  let context = Pizzicato.context
  let source = context.createBufferSource()
  source.buffer = context.createBuffer(1, 1, 22050)
  source.connect(context.destination)
  source.start()
  var noSleep = new NoSleep();
  noSleep.enable()
}