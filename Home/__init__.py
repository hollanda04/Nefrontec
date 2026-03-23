from flask import Flask

def create_app():
    app = Flask(__name__)
    app.config.from_object('Home.config.Config')

    from Home.routes import main
    app.register_blueprint(main.bp)

    return app
