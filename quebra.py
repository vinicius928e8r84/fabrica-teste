def tentar(acao):
    try:
        return acao()
    except Exception:
        pass
