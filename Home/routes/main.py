from flask import Blueprint, render_template

bp = Blueprint('main', __name__)

@bp.route("/")
def index():
    return render_template("index.html")

@bp.route('/login')
def login():
    return render_template('login.html')

@bp.route('/logout')
def logout():
    return render_template('login.html')

@bp.route('/cadastro')
def cadastro():
    return render_template('cadastro.html')

