def tentar(acao):
    try:
        return acao()
    except:
        return None
