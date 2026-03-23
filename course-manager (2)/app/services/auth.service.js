(function () {
    angular
        .module('courseApp')
        .service('AuthService', AuthService);

    function AuthService() {

        var isAuthenticated = false;

        this.login = function (username, password) {
            if (username === 'admin' && password === 'admin') {
                isAuthenticated = true;
                return true;
            }
            return false;

        };
        
        this.logout = function () {
            isAuthenticated = false;
        };

        this.isloggedIn = function () {
            return isAuthenticated;
        };
    }

})();
